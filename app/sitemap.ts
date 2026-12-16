import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Privacy is left out until the approved notice is published.
const routes = ['', '/about', '/sectors', '/quality', '/responsible-trade', '/insights', '/contact', '/legal'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r || '/'}` }));
}
