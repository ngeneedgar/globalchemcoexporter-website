// Shared rules for the contact form, used by the browser and the server.
export const LIMITS = { name: 100, company: 150, email: 254, message: 4000, minMessage: 10 } as const;

export type ContactFields = { name: string; company: string; email: string; message: string };
export type FieldErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: ContactFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.name.trim()) e.name = 'Please enter your name.';
  else if (f.name.length > LIMITS.name) e.name = `Please keep this under ${LIMITS.name} characters.`;
  if (f.company.length > LIMITS.company) e.company = `Please keep this under ${LIMITS.company} characters.`;
  if (!f.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL.test(f.email.trim()) || f.email.length > LIMITS.email) e.email = 'Please check this email address.';
  if (f.message.trim().length < LIMITS.minMessage) e.message = `Please write at least ${LIMITS.minMessage} characters.`;
  else if (f.message.length > LIMITS.message) e.message = `Please keep this under ${LIMITS.message} characters.`;
  return e;
}
