import { ogImage, ogSize } from '@/lib/og';
import { products } from '@/lib/products';

export const alt = 'Fertilizer product from Globalchemcoexporter';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug)!;
  return ogImage({ eyebrow: 'Fertilizer product', title: p.name, badge: p.grade, photo: p.image.src });
}
