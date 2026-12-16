'use client';

import { useState } from 'react';

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      // Older browsers and embedded views: fall back to a hidden text field.
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(field);
      field.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      field.remove();
    }
    setState(ok ? 'copied' : 'error');
    setTimeout(() => setState('idle'), 2000);
  };

  return (
    <button type="button" className="copy-btn" data-state={state} onClick={copy}>
      <span className="copy-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="6.5" y="6.5" width="10" height="10" />
          <path d="M3.5 13.5v-10h10" />
        </svg>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 10.5l4 4 8-9" />
        </svg>
      </span>
      <span aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'error' ? 'Copy failed' : 'Copy email'}
      </span>
    </button>
  );
}
