'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LIMITS, validate, type ContactFields, type FieldErrors } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'sent' | 'error';
const EMPTY: ContactFields = { name: '', company: '', email: '', message: '' };

export default function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFields, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [notice, setNotice] = useState('');
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => { if (status === 'sent') doneRef.current?.focus(); }, [status]);

  const errors = { ...validate(fields), ...serverErrors };
  const show = (k: keyof ContactFields) => (touched[k] || serverErrors[k] ? errors[k] : undefined);

  const set = (k: keyof ContactFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (serverErrors[k]) setServerErrors((s) => ({ ...s, [k]: undefined }));
  };
  const blur = (k: keyof ContactFields) => () => setTouched((t) => ({ ...t, [k]: true }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    const clientErrors = validate(fields);
    if (Object.keys(clientErrors).length) {
      setTouched({ name: true, company: true, email: true, message: true });
      const first = Object.keys(clientErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus('sending');
    setNotice('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, website: honeypot.current?.value ?? '', startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus('sent');
        setFields(EMPTY);
        setTouched({});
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
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <svg className="done-check" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="26" fill="none" strokeWidth="2.5" />
          <path d="M17 29l7.5 7.5L40 21" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="subheading-3">Thank you. Your message has been sent.</h3>
        <p className="text-7">We will reply by email.</p>
        <button type="button" className="link-7 form-again" onClick={() => { setStatus('idle'); startedAt.current = Date.now(); }}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (k: 'name' | 'company' | 'email', label: string, opts: { type?: string; auto: string; optional?: boolean; max: number }) => (
    <div className="field" data-invalid={!!show(k) || undefined}>
      <label htmlFor={`cf-${k}`}>
        {label} {opts.optional && <span className="optional">(optional)</span>}
      </label>
      <input
        id={`cf-${k}`} name={k} type={opts.type ?? 'text'} autoComplete={opts.auto} maxLength={opts.max}
        value={fields[k]} onChange={set(k)} onBlur={blur(k)}
        aria-invalid={!!show(k)} aria-describedby={show(k) ? `cf-${k}-err` : undefined}
        required={!opts.optional}
        {...(k === 'email' ? { inputMode: 'email' as const, autoCapitalize: 'off', spellCheck: false } : {})}
      />
      <p className="field-error" id={`cf-${k}-err`} aria-live="polite">{show(k) ?? ''}</p>
    </div>
  );

  const count = fields.message.length;

  return (
    <form ref={formRef} className="contact-form" onSubmit={submit} noValidate aria-busy={status === 'sending'}>
      <div className="field-row">
        {field('name', 'Name', { auto: 'name', max: LIMITS.name })}
        {field('company', 'Company', { auto: 'organization', optional: true, max: LIMITS.company })}
      </div>
      {field('email', 'Email', { type: 'email', auto: 'email', max: LIMITS.email })}
      <div className="field" data-invalid={!!show('message') || undefined}>
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message" name="message" rows={6} maxLength={LIMITS.message}
          value={fields.message} onChange={set('message')} onBlur={blur('message')}
          aria-invalid={!!show('message')} aria-describedby="cf-message-err cf-message-count" required
        />
        <div className="field-foot">
          <p className="field-error" id="cf-message-err" aria-live="polite">{show('message') ?? ''}</p>
          <p className="field-count" id="cf-message-count" data-near={count > LIMITS.message * 0.9 || undefined}>
            {count} / {LIMITS.message}
          </p>
        </div>
      </div>

      {/* Hidden from people; bots tend to fill it in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" ref={honeypot} />
      </div>

      {notice && <p className="form-notice" role="alert">{notice}</p>}

      <div className="form-actions">
        <button className="link-5 submit-btn" type="submit" data-state={status} disabled={status === 'sending'}>
          <span className="submit-label">{status === 'sending' ? 'Sending' : 'Send message'}</span>
          <span className="submit-spinner" aria-hidden="true" />
          <svg className="icon-1" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
        </button>
        <p className="form-privacy">
          We use your details only to reply to your message. See our <Link className="link-14" href="/privacy">privacy notice</Link>.
        </p>
      </div>
    </form>
  );
}
