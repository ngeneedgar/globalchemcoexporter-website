import type { Product } from '@/lib/products';

export default function PhotoCredits({ items }: { items: Product[] }) {
  const credited = items.filter((p) => p.image.credit);
  if (!credited.length) return null;
  return (
    <p className="card-credits">
      Photos:{' '}
      {credited.map((p, i) => (
        <span key={p.slug}>
          {i > 0 && '; '}
          {p.short}: <a href={p.image.creditUrl} rel="noopener">{p.image.credit}</a>
        </span>
      ))}
      .
    </p>
  );
}
