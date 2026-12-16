import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { products } from '@/lib/products';

const routes = ['', '/products', ...products.map((p) => `/products/${p.slug}`), '/about', '/sectors', '/quality', '/responsible-trade', '/insights', '/contact', '/legal', '/privacy'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r || '/'}` }));
}
