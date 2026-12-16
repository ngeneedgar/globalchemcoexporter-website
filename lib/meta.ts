import type { Metadata } from 'next';

export function pageMeta(title: string, description: string, path: string, opts: { noindex?: boolean } = {}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', title, description, url: path, images: ['/images/hero-hexagons.jpg'] },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
