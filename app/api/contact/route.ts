import { site } from '@/lib/site';
import { validate, type ContactFields } from '@/lib/contact';

// Settings (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required to send
//   CONTACT_TO      inbox that receives messages (default: site email)
//   CONTACT_FROM    verified sender, e.g. "Website <web@yourdomain.com>"
//                   (default: Resend's test sender, which only delivers to the Resend account owner)

const MIN_FILL_MS = 3000; // humans take longer than this to fill the form
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best-effort, per server instance

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');
  const fields: ContactFields = { name: str('name'), company: str('company'), email: str('email'), message: str('message') };

  // Spam checks: hidden field must stay empty, and the form can't be submitted instantly.
  const startedAt = Number(body.startedAt) || 0;
  if (str('website') || Date.now() - startedAt < MIN_FILL_MS) {
    return Response.json({ ok: true }); // look successful to bots
  }

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: 'Too many messages. Please try again later or email us directly.' }, { status: 429 });
  }

  const errors = validate(fields);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('Contact form: RESEND_API_KEY is not set.');
    return Response.json({ ok: false, error: `The form is not connected yet. Please email ${site.email}.` }, { status: 503 });
  }

  const name = oneLine(fields.name);
  const company = oneLine(fields.company);
  const email = fields.email.trim();
  const message = fields.message.trim();

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || `${site.name} website <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO || site.email],
      reply_to: email,
      subject: `Website enquiry from ${name}${company ? `, ${company}` : ''}`,
      text: `Name: ${name}\nCompany: ${company || '-'}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${esc(name)}<br><strong>Company:</strong> ${esc(company || '-')}<br><strong>Email:</strong> ${esc(email)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error('Contact form: Resend error', res.status, await res.text());
    return Response.json({ ok: false, error: `Your message could not be sent. Please email ${site.email}.` }, { status: 502 });
  }
  return Response.json({ ok: true });
}
