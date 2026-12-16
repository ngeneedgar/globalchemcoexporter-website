// Product inquiry rules, shared by browser and server.
import { INQUIRY, products } from '@/lib/products';

export type InquiryFields = {
  product: string; grade: string; quantity: string; destination: string; incoterm: string; packaging: string;
  name: string; company: string; email: string; phone: string; message: string;
};
export type InquiryErrors = Partial<Record<keyof InquiryFields, string>>;

export const EMPTY_INQUIRY: InquiryFields = {
  product: '', grade: '', quantity: '', destination: '', incoterm: '', packaging: '',
  name: '', company: '', email: '', phone: '', message: '',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const max = (v: string, n: number) => v.length > n;

export function validateInquiry(f: InquiryFields): InquiryErrors {
  const e: InquiryErrors = {};
  if (!products.some((p) => p.slug === f.product)) e.product = 'Please choose a product.';
  if (max(f.grade, 120)) e.grade = 'Please keep this under 120 characters.';
  const q = Number(f.quantity);
  if (!f.quantity.trim()) e.quantity = 'Please enter a quantity.';
  else if (!Number.isFinite(q) || q <= 0) e.quantity = 'Please enter a number of tonnes.';
  else if (q > 10_000_000) e.quantity = 'Please check this quantity.';
  if (!f.destination.trim()) e.destination = 'Please enter the destination country or port.';
  else if (max(f.destination, 120)) e.destination = 'Please keep this under 120 characters.';
  if (f.incoterm && !INQUIRY.incoterms.includes(f.incoterm)) e.incoterm = 'Please choose an option.';
  if (f.packaging && !INQUIRY.packaging.includes(f.packaging)) e.packaging = 'Please choose an option.';
  if (!f.name.trim()) e.name = 'Please enter your name.';
  else if (max(f.name, 100)) e.name = 'Please keep this under 100 characters.';
  if (!f.company.trim()) e.company = 'Please enter your company.';
  else if (max(f.company, 150)) e.company = 'Please keep this under 150 characters.';
  if (!f.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL.test(f.email.trim()) || max(f.email, 254)) e.email = 'Please check this email address.';
  if (f.phone && (max(f.phone, 40) || !/^[+\d\s().-]{6,}$/.test(f.phone))) e.phone = 'Please check this phone number.';
  if (max(f.message, 3000)) e.message = 'Please keep this under 3000 characters.';
  return e;
}
