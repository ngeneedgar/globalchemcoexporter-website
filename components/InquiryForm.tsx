'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { EMPTY_INQUIRY, validateInquiry, type InquiryErrors, type InquiryFields } from '@/lib/inquiry';
import { INQUIRY, products } from '@/lib/products';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type K = keyof InquiryFields;

export default function InquiryForm({ product = '' }: { product?: string }) {
  const initial = { ...EMPTY_INQUIRY, product };
  const [f, setF] = useState<InquiryFields>(initial);
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [notice, setNotice] = useState('');
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => { if (status === 'sent') doneRef.current?.focus(); }, [status]);

  const errors = { ...validateInquiry(f), ...serverErrors };
  const err = (k: K) => (touched[k] || serverErrors[k] ? errors[k] : undefined);
  const bind = (k: K) => ({
    id: `iq-${k}`,
    name: k,
    value: f[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setF((s) => ({ ...s, [k]: e.target.value }));
      if (serverErrors[k]) setServerErrors((s) => ({ ...s, [k]: undefined }));
    },
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    'aria-invalid': !!err(k),
    'aria-describedby': `iq-${k}-err`,
  });
  const wrap = (k: K, label: string, control: React.ReactNode, opts: { optional?: boolean; hint?: string } = {}) => (
    <div className="field" data-invalid={!!err(k) || undefined}>
      <label htmlFor={`iq-${k}`}>{label} {opts.optional && <span className="optional">(optional)</span>}</label>
      {control}
      <p className="field-error" id={`iq-${k}-err`} aria-live="polite">{err(k) ?? opts.hint ?? ''}</p>
    </div>
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    const clientErrors = validateInquiry(f);
    if (Object.keys(clientErrors).length) {
      setTouched(Object.fromEntries(Object.keys(EMPTY_INQUIRY).map((k) => [k, true])));
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(clientErrors)[0]}"]`)?.focus();
      return;
    }
    setStatus('sending');
    setNotice('');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, website: honeypot.current?.value ?? '', startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('sent');
        return;
      }
      if (data.errors) setServerErrors(data.errors);
      setNotice(data.error ?? 'Please check the highlighted fields.');
      setStatus('error');
    } catch {
      setNotice('No connection. Please check your internet and try again.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    const p = products.find((x) => x.slug === f.product);
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <svg className="done-check" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="26" fill="none" strokeWidth="2.5" />
          <path d="M17 29l7.5 7.5L40 21" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="subheading-3">Thank you. Your inquiry has been received.</h3>
        <p className="text-7">
          {p ? `${p.short}, ${f.quantity} t to ${f.destination}. ` : ''}We will reply by email with availability and an offer.
        </p>
        <button type="button" className="link-7 form-again" onClick={() => { setF(initial); setTouched({}); setStatus('idle'); startedAt.current = Date.now(); }}>
          Send another inquiry
        </button>
      </div>
    );
  }

  const selected = products.find((p) => p.slug === f.product);

  return (
    <form ref={formRef} className="contact-form inquiry-form" onSubmit={submit} noValidate aria-busy={status === 'sending'}>
      <fieldset className="form-group">
        <legend>Your requirement</legend>
        <div className="field-row">
          {wrap('product', 'Product', (
            <select {...bind('product')} required>
              <option value="">Choose a product</option>
              {products.map((p) => <option key={p.slug} value={p.slug}>{p.name} ({p.grade})</option>)}
            </select>
          ))}
          {wrap('grade', 'Grade or specification', (
            <input {...bind('grade')} type="text" maxLength={120} placeholder={selected?.forms.join(' / ') ?? 'e.g. granular'} />
          ), { optional: true })}
        </div>
        <div className="field-row">
          {wrap('quantity', 'Quantity (tonnes)', (
            <input {...bind('quantity')} type="text" inputMode="decimal" autoComplete="off" maxLength={12} placeholder="e.g. 5000" required />
          ))}
          {wrap('destination', 'Destination country or port', (
            <input {...bind('destination')} type="text" autoComplete="country-name" maxLength={120} required />
          ))}
        </div>
        <div className="field-row">
          {wrap('incoterm', 'Incoterm', (
            <div className="chips" role="radiogroup" aria-label="Incoterm">
              {INQUIRY.incoterms.map((o) => (
                <label key={o} className="chip-option">
                  <input type="radio" name="incoterm" value={o} checked={f.incoterm === o} onChange={() => setF((s) => ({ ...s, incoterm: o }))} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          ), { optional: true })}
          {wrap('packaging', 'Packaging', (
            <div className="chips" role="radiogroup" aria-label="Packaging">
              {INQUIRY.packaging.map((o) => (
                <label key={o} className="chip-option">
                  <input type="radio" name="packaging" value={o} checked={f.packaging === o} onChange={() => setF((s) => ({ ...s, packaging: o }))} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          ), { optional: true })}
        </div>
      </fieldset>

      <fieldset className="form-group">
        <legend>Your details</legend>
        <div className="field-row">
          {wrap('name', 'Name', <input {...bind('name')} type="text" autoComplete="name" maxLength={100} required />)}
          {wrap('company', 'Company', <input {...bind('company')} type="text" autoComplete="organization" maxLength={150} required />)}
        </div>
        <div className="field-row">
          {wrap('email', 'Email', <input {...bind('email')} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} maxLength={254} required />)}
          {wrap('phone', 'Phone or WhatsApp', <input {...bind('phone')} type="tel" autoComplete="tel" maxLength={40} />, { optional: true })}
        </div>
        {wrap('message', 'Notes', <textarea {...bind('message')} rows={4} maxLength={3000} placeholder="Delivery window, required documents, inspection, payment terms…" />, { optional: true })}
      </fieldset>

      <div className="hp" aria-hidden="true">
        <label htmlFor="iq-website">Website</label>
        <input id="iq-website" name="website" type="text" tabIndex={-1} autoComplete="off" ref={honeypot} />
      </div>

      {notice && <p className="form-notice" role="alert">{notice}</p>}

      <div className="form-actions">
        <button className="link-5 submit-btn" type="submit" data-state={status} disabled={status === 'sending'}>
          <span className="submit-label">{status === 'sending' ? 'Sending' : 'Request an offer'}</span>
          <span className="submit-spinner" aria-hidden="true" />
          <svg className="icon-1" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
        </button>
        <p className="form-privacy">
          We use your details only to answer this inquiry. See our <Link className="link-14" href="/privacy">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
}
