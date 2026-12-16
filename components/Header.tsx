'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { mainNav, site } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll while the mobile menu covers the screen.
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    return () => document.documentElement.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const current = (href: string) => (pathname === href ? 'page' : undefined);

  return (
    <header className="header-1">
      <div className="box-1">
        <Link className="link-1" href="/" aria-label="Home">
          <img className="image-1" src="/logo/logo-header.svg" alt={site.logoAlt} width={176} height={61} />
        </Link>
        <nav className="nav-1 nav-wide" aria-label="Main">
          {mainNav.map((l) => (
            <Link key={l.href} className="link-2" href={l.href} aria-current={current(l.href)}>{l.label}</Link>
          ))}
          <Link className="link-3" href="/contact" aria-current={current('/contact')}>Contact</Link>
        </nav>
        <button ref={button} className="button-1 nav-btn" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span className="burger" aria-hidden="true"><span /><span /></span>
          <span className="nav-btn-label">{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>
      <nav id="mobile-menu" data-open={open} inert={!open} className="nav-2 nav-small" aria-label="Main, mobile">
        {[...mainNav, { href: '/contact', label: 'Contact' }].map((l, i) => (
          <Link key={l.href} className="link-4" href={l.href} aria-current={current(l.href)} style={{ '--i': i } as React.CSSProperties}>
            <span>{l.label}</span>
            <svg className="icon-1" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
          </Link>
        ))}
        <p className="menu-contact" style={{ '--i': mainNav.length + 1 } as React.CSSProperties}>{site.email}</p>
      </nav>
    </header>
  );
}
