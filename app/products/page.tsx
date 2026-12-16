import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import InquiryForm from '@/components/InquiryForm';
import PhotoCredits from '@/components/PhotoCredits';
import { pageMeta } from '@/lib/meta';
import { products } from '@/lib/products';

export const metadata = pageMeta(
  'Fertilizer Products | Globalchemcoexporter',
  'Urea, ammonium sulphate, DAP, MAP, MOP and NPK compound fertilizers: typical specifications, packaging and product inquiries.',
  '/products',
);

export default function ProductsPage() {
  return (
    <main id="main">
      <section className="section-7">
        <div className="box-24">
          <nav className="nav-3" aria-label="Breadcrumb">
            <Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Products</span>
          </nav>
          <div className="box-25">
            <div>
              <h1 className="title-2">Fertilizer products</h1>
              <p className="text-12">Nitrogen, phosphate, potash and compound fertilizers for international buyers, in bags or in bulk.</p>
            </div>
            <div className="box-26"><Image className="image-2" src="/images/sector-compound.jpg" width={1000} height={750} alt="Multi-coloured compound fertilizer granules" sizes="100vw" preload /></div>
          </div>
        </div>
      </section>

      <section className="section-3">
        <div className="box-5">
          <div className="box-7"><h2 className="heading-1">Our range</h2></div>
          <div className="product-grid">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="product-card">
                <div className="product-card-media">
                  <Image className="image-2" src={p.image.src} width={760} height={570} alt={p.image.alt} sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" />
                  <span className="grade-badge">{p.grade}</span>
                </div>
                <div className="product-card-body">
                  <p className="text-6">{p.category}</p>
                  <h3 className="subheading-1">{p.name}</h3>
                  <p className="text-3">{p.summary}</p>
                  <span className="link-7">View specifications<Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
          <PhotoCredits items={products} />
        </div>
      </section>

      <section className="section-2" id="inquiry" aria-labelledby="inquiry-heading">
        <div className="box-5">
          <div className="box-6">
            <div>
              <h2 className="heading-1" id="inquiry-heading">Request an offer</h2>
              <p className="text-2 form-intro">Tell us the product, quantity and destination. We reply by email with availability, specifications and an offer.</p>
            </div>
            <InquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
