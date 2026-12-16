import type { Metadata } from 'next';

export function pageMeta(title: string, description: string, path: string, opts: { noindex?: boolean; image?: string; imageAlt?: string } = {}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', title, description, url: path, images: [{ url: opts.image ?? '/opengraph-image', width: 1200, height: 630, alt: opts.imageAlt ?? 'Globalchemcoexporter: fertilizer trading from Basel, Switzerland' }] },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
