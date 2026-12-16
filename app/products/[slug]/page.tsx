import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Arrow from '@/components/Arrow';
import InquiryForm from '@/components/InquiryForm';
import PhotoCredits from '@/components/PhotoCredits';
import { pageMeta } from '@/lib/meta';
import { getProduct, products } from '@/lib/products';
import { site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMeta(`${p.name} ${p.grade} | ${site.name}`, `${p.summary} Typical specifications, packaging and inquiries.`, `/products/${p.slug}`, { image: `/products/${p.slug}/opengraph-image`, imageAlt: `${p.name} ${p.grade}, fertilizer from ${site.name}` });
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.summary,
    category: `${p.category} fertilizer`,
    image: site.url + p.image.src,
    brand: { '@type': 'Organization', name: site.name },
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="section-7">
        <div className="box-24">
          <nav className="nav-3" aria-label="Breadcrumb">
            <Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span>
            <Link className="link-13" href="/products">Products</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{p.short}</span>
          </nav>
          <div className="box-25">
            <div>
              <p className="eyebrow">{p.category} fertilizer</p>
              <h1 className="title-2">{p.name}</h1>
              <p className="npk-line" aria-label={`Grade ${p.grade}`}>{p.grade}</p>
              <p className="text-12">{p.summary}</p>
              <div className="box-4 product-actions">
                <a className="link-5" href="#inquiry">Request an offer<Arrow /></a>
                <a className="link-6 on-light" href="#specs">Specifications</a>
              </div>
            </div>
            <div className="box-26">
              <Image className="image-2" src={p.image.src} width={760} height={570} alt={p.image.alt} sizes="100vw" preload />
            </div>
          </div>
          {p.image.credit && <p className="photo-credit">Photo: <a href={p.image.creditUrl} rel="noopener">{p.image.credit}</a></p>}
        </div>
      </section>

      <section className="section-2">
        <div className="box-5">
          <div className="box-6">
            <h2 className="heading-1">About {p.short}</h2>
            <div>
              {p.about.map((t) => <p key={t} className="text-2">{t}</p>)}
              <dl className="fact-row">
                <div><dt>Formula</dt><dd>{p.formula}</dd></div>
                <div><dt>CAS</dt><dd>{p.cas}</dd></div>
                <div><dt>HS code</dt><dd>{p.hs}</dd></div>
                <div><dt>Forms</dt><dd>{p.forms.join(', ')}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section-3" id="specs" aria-labelledby="specs-heading">
        <div className="box-5">
          <div className="box-6">
            <div>
              <h2 className="heading-1" id="specs-heading">Typical specification</h2>
              <p className="text-2 form-intro">Final values are fixed in the contract and confirmed by the producer&apos;s certificate of analysis.</p>
            </div>
            <table className="spec-table">
              <tbody>
                {p.specs.map((s) => (
                  <tr key={s.label}><th scope="row">{s.label}</th><td>{s.value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-2">
        <div className="box-5">
          <div className="info-cols">
            <div>
              <h2 className="heading-4 dark">Uses</h2>
              <ul className="tick-list">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
            <div>
              <h2 className="heading-4 dark">Typical crops</h2>
              <ul className="chip-list">{p.crops.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <div>
              <h2 className="heading-4 dark">Packaging</h2>
              <ul className="tick-list">{p.packaging.map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-3" id="inquiry" aria-labelledby="inquiry-heading">
        <div className="box-5">
          <div className="box-6">
            <div>
              <h2 className="heading-1" id="inquiry-heading">Request an offer for {p.short}</h2>
              <p className="text-2 form-intro">Tell us the quantity and destination. We reply by email with availability, specifications and an offer.</p>
            </div>
            <InquiryForm product={p.slug} />
          </div>
        </div>
      </section>

      <section className="section-5">
        <div className="box-5">
          <div className="box-7"><h2 className="heading-1">Other products</h2><Link className="link-7" href="/products">All products<Arrow /></Link></div>
          <div className="product-grid">
            {others.map((o) => (
              <Link key={o.slug} href={`/products/${o.slug}`} className="product-card">
                <div className="product-card-media">
                  <Image className="image-2" src={o.image.src} width={760} height={570} alt={o.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" />
                  <span className="grade-badge">{o.grade}</span>
                </div>
                <div className="product-card-body">
                  <p className="text-6">{o.category}</p>
                  <h3 className="subheading-1">{o.name}</h3>
                  <span className="link-7">View specifications<Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
          <PhotoCredits items={others} />
        </div>
      </section>
    </main>
  );
}
