import { validate, type ContactFields } from '@/lib/contact';
import { esc, looksLikeBot, oneLine, rateLimited, readJson, sendMail, str } from '@/lib/mail';

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  if (looksLikeBot(body)) return Response.json({ ok: true }); // look successful to bots
  if (rateLimited(request)) {
    return Response.json({ ok: false, error: 'Too many messages. Please try again later or email us directly.' }, { status: 429 });
  }

  const fields: ContactFields = { name: str(body, 'name'), company: str(body, 'company'), email: str(body, 'email'), message: str(body, 'message') };
  const errors = validate(fields);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const name = oneLine(fields.name);
  const company = oneLine(fields.company);
  const email = fields.email.trim();
  const message = fields.message.trim();

  const result = await sendMail({
    replyTo: email,
    subject: `Website enquiry from ${name}${company ? `, ${company}` : ''}`,
    text: `Name: ${name}\nCompany: ${company || '-'}\nEmail: ${email}\n\n${message}`,
    html: `<p><strong>Name:</strong> ${esc(name)}<br><strong>Company:</strong> ${esc(company || '-')}<br><strong>Email:</strong> ${esc(email)}</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
  });
  return result.ok ? Response.json({ ok: true }) : Response.json({ ok: false, error: result.error }, { status: result.status });
}
