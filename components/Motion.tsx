'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Elements that fade and rise into view as they scroll in. Children of grids get a stagger.
const REVEAL = [
  'main section h2', 'main section .text-2', 'main section .text-4', 'main section .text-8',
  '.box-13', '.box-7', '.box-6 > div', '.box-12 > div',
];
const STAGGER = ['.box-8 > *', '.box-17 > *', '.box-20 > *', '.box-13 > *'];

export default function Motion() {
  const pathname = usePathname();

  // Scroll reveals
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window)) return;
    const items = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>(REVEAL.join(',')).forEach((el) => {
      if (!el.closest('.section-1, .section-7')) items.add(el);
    });
    STAGGER.forEach((sel) =>
      document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        const i = Array.prototype.indexOf.call(el.parentElement!.children, el);
        el.style.setProperty('--stagger', String(i));
        items.add(el);
      }),
    );
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
      // Start before the element reaches the screen so fast scrolling on phones never shows blank areas.
      { rootMargin: '0px 0px 25% 0px', threshold: 0 },
    );
    items.forEach((el) => {
      // Already on screen at load: show without waiting.
      el.classList.add('reveal');
      io.observe(el);
    });
    root.classList.add('motion-ready');
    return () => io.disconnect();
  }, [pathname]);

  // Scroll progress bar and header that hides on the way down
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.header-1');
    const bar = document.querySelector<HTMLElement>('.scroll-progress');
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar?.style.setProperty('--progress', String(max > 0 ? y / max : 0));
      const delta = y - last;
      if (header && !document.documentElement.classList.contains('menu-open')) {
        header.classList.toggle('is-scrolled', y > 8);
        // Ignore tiny movements (finger jitter, iOS bounce) so the header doesn't flicker.
        if (Math.abs(delta) > 6) header.classList.toggle('is-hidden', delta > 0 && y > 140);
        if (y <= 140) header.classList.remove('is-hidden');
      }
      if (Math.abs(delta) > 6 || y <= 140) last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
