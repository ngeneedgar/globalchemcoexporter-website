import { EMPTY_INQUIRY, validateInquiry, type InquiryFields } from '@/lib/inquiry';
import { esc, looksLikeBot, oneLine, rateLimited, readJson, sendMail, str } from '@/lib/mail';
import { getProduct } from '@/lib/products';

const LABELS: Record<keyof InquiryFields, string> = {
  product: 'Product', grade: 'Grade / specification', quantity: 'Quantity (tonnes)', destination: 'Destination',
  incoterm: 'Incoterm', packaging: 'Packaging', name: 'Name', company: 'Company', email: 'Email', phone: 'Phone', message: 'Notes',
};

export async function POST(request: Request) {
  const body = await readJson(request);
  if (!body) return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  if (looksLikeBot(body)) return Response.json({ ok: true });
  if (rateLimited(request)) {
    return Response.json({ ok: false, error: 'Too many requests. Please try again later or email us directly.' }, { status: 429 });
  }

  const f = Object.fromEntries(Object.keys(EMPTY_INQUIRY).map((k) => [k, str(body, k)])) as InquiryFields;
  const errors = validateInquiry(f);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const product = getProduct(f.product)!;
  const rows = (Object.keys(LABELS) as (keyof InquiryFields)[])
    .filter((k) => k !== 'message')
    .map((k) => [LABELS[k], k === 'product' ? `${product.name} (${product.grade})` : oneLine(f[k]) || '-'] as const);

  const result = await sendMail({
    replyTo: f.email.trim(),
    subject: `Product inquiry: ${product.short}, ${oneLine(f.quantity)} t to ${oneLine(f.destination)} (${oneLine(f.company)})`,
    text: rows.map(([l, v]) => `${l}: ${v}`).join('\n') + `\n\n${f.message.trim() || '-'}`,
    html:
      `<table cellpadding="6" style="border-collapse:collapse">${rows.map(([l, v]) => `<tr><td><strong>${esc(l)}</strong></td><td>${esc(v)}</td></tr>`).join('')}</table>` +
      `<p style="white-space:pre-wrap">${esc(f.message.trim() || '-')}</p>`,
  });
  return result.ok ? Response.json({ ok: true }) : Response.json({ ok: false, error: result.error }, { status: result.status });
}
