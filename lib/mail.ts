import { site } from '@/lib/site';

// Server-only helpers shared by the contact and inquiry endpoints.
// Settings (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required to send
//   CONTACT_TO      inbox that receives messages (default: site email)
//   CONTACT_FROM    verified sender, e.g. "Website <web@globalchemcoexporter.com>"

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // best-effort, per server instance

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const b = await request.json();
    return b && typeof b === 'object' ? (b as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export const str = (body: Record<string, unknown>, k: string) => (typeof body[k] === 'string' ? (body[k] as string) : '');

/** True when the submission looks automated (honeypot filled or sent too fast). */
export function looksLikeBot(body: Record<string, unknown>) {
  const startedAt = Number(body.startedAt) || 0;
  return !!str(body, 'website') || Date.now() - startedAt < MIN_FILL_MS;
}

export function rateLimited(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export type MailResult = { ok: true } | { ok: false; status: number; error: string };

export async function sendMail(opts: { replyTo: string; subject: string; text: string; html: string }): Promise<MailResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('Mail: RESEND_API_KEY is not set.');
    return { ok: false, status: 503, error: `The form is not connected yet. Please email ${site.email}.` };
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || `${site.name} website <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO || site.email],
      reply_to: opts.replyTo,
      subject: opts.subject,
      text: opts.text,
      html: opts.html,
    }),
  });
  if (!res.ok) {
    console.error('Mail: Resend error', res.status, await res.text());
    return { ok: false, status: 502, error: `Your message could not be sent. Please email ${site.email}.` };
  }
  return { ok: true };
}
