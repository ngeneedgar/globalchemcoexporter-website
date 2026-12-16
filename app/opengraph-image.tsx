import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Globalchemcoexporter: fertilizer trading from Basel, Switzerland';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return ogImage({ eyebrow: 'Fertilizer trade', title: 'Chemical expertise. Global reach.', photo: '/images/hero-hexagons.jpg' });
}
