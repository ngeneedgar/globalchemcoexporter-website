import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';
import { site } from '@/lib/site';

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url + '/',
  email: site.email,
  logo: site.url + '/logo/logo-color.svg',
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressCountry: site.address.countryCode },
};

export const metadata = pageMeta('Globalchemcoexporter | International Chemical Trade', 'Learn about Globalchemcoexporter, an international chemical sourcing and export business, and its approach to responsible chemical trade.', '/');

export default function HomePage() {
  return (
<main id="main">
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
<section className="section-1">
<Image className="image-2" src="/images/hero-hexagons.jpg" width="1800" height="940" alt="" sizes="100vw" preload /><div className="hero-shade"></div>
<div className="box-2"><div className="box-3"><h1 className="title-1"><span className="span-1">Chemical expertise.</span> <span className="span-1">Global reach.</span></h1>
<p className="text-1">Globalchemcoexporter is an international chemical sourcing and export business. Our approach places technical clarity, responsible trade and professional communication at the centre of our corporate identity.</p>
<div className="box-4"><Link className="link-5" href="/about">Explore our company<Arrow /></Link><Link className="link-6" href="/responsible-trade">Responsible trade<Arrow /></Link></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><h2 className="heading-1">A global perspective on chemical trade</h2>
<div><p className="text-2">The chemical industry connects material science, manufacturing and essential industrial processes. Globalchemcoexporter aims to support these connections through an informed approach to chemical sourcing and international business relationships.</p>
<Link className="link-7" href="/about">About us<Arrow /></Link></div>
</div>
</div>
</section>
<section className="section-3">
<div className="box-5"><div className="box-7"><h2 className="heading-1">Fertilizer sectors</h2>
<Link className="link-7" href="/products">View all products<Arrow /></Link></div>
<div className="box-8"><article className="article-1">
<div className="box-9"><Image className="image-2" src="/images/sector-nitrogen.jpg" width="760" height="570" alt="White fertilizer granules" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div className="box-10"><h3 className="subheading-1">Nitrogen</h3>
<div className="box-11"><p className="text-3">Nitrogen compounds support leaf and stem growth in crops and feed a wide range of industrial processes.</p>
</div>
<Link className="link-7" href="/products/urea">Discover more<Arrow /></Link></div>
</article>
<article className="article-1">
<div className="box-9"><Image className="image-2" src="/images/sector-phosphate.jpg" width="1000" height="750" alt="Dark grey fertilizer granules" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div className="box-10"><h3 className="subheading-1">Phosphate</h3>
<div className="box-11"><p className="text-3">Phosphates carry phosphorus, an element that plants need for roots, energy transfer and seed formation.</p>
</div>
<Link className="link-7" href="/products/dap">Discover more<Arrow /></Link></div>
</article>
<article className="article-1">
<div className="box-9"><Image className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div className="box-10"><h3 className="subheading-1">Potash</h3>
<div className="box-11"><p className="text-3">Potash is the common name for potassium salts, which help plants to regulate water.</p>
</div>
<Link className="link-7" href="/products/mop">Discover more<Arrow /></Link></div>
</article>
<article className="article-1">
<div className="box-9"><Image className="image-2" src="/images/sector-compound.jpg" width="1000" height="750" alt="Blended fertilizer granules in several colours" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div className="box-10"><h3 className="subheading-1">Compound fertilizers</h3>
<div className="box-11"><p className="text-3">Compound fertilizers combine nitrogen, phosphorus and potassium in stated ratios.</p>
</div>
<Link className="link-7" href="/products/npk">Discover more<Arrow /></Link></div>
</article>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-12"><div className="box-13" role="img" aria-label="Periodic table tiles for nitrogen, phosphorus and potassium"><div className="box-14"><span className="span-2">7</span><span className="span-3">N</span><span className="span-4">Nitrogen<br />14.007</span></div>
<div className="box-15"><span className="span-2">15</span><span className="span-3">P</span><span className="span-4">Phosphorus<br />30.974</span></div>
<div className="box-16"><span className="span-2">19</span><span className="span-3">K</span><span className="span-4">Potassium<br />39.098</span></div>
</div>
<div><h2 className="heading-2">Quality begins with knowing the substance</h2>
<p className="text-4">Accurate substance identification, appropriate documentation and regulatory awareness are fundamental to responsible chemical trade. Our goal is to promote transparency throughout our business communications.</p>
<Link className="link-7" href="/quality">Quality &amp; stewardship<Arrow /></Link></div>
</div>
</div>
</section>
<section className="section-4">
<div className="box-5"><div className="box-17"><article className="article-2">
<div className="box-18"><Image className="image-2" src="/images/shipping-containers.jpg" width="1440" height="900" alt="Stacked shipping containers" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div className="box-19"><h2 className="heading-3">Responsible trade</h2>
<p className="text-5">Rules change with the substance, the grade, the destination and the use. We treat that review as part of the work.</p>
<Link className="link-8" href="/responsible-trade">Our commitments<Arrow /></Link></div>
</article>
<article className="article-2">
<div className="box-18"><Image className="image-2" src="/images/hero-hexagons.jpg" width="1800" height="940" alt="Hexagonal glass crystals in green and blue" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div className="box-19"><h2 className="heading-3">Our values</h2>
<p className="text-5">Integrity, technical discipline, responsibility and professionalism guide how we communicate.</p>
<Link className="link-8" href="/about">What we stand for<Arrow /></Link></div>
</article>
</div>
</div>
</section>
<section className="section-5">
<div className="box-5"><div className="box-7"><h2 className="heading-1">Insights</h2>
<Link className="link-7" href="/insights">View all insights<Arrow /></Link></div>
<div className="box-20"><article className="article-3">
<p className="text-6">Explainer</p>
<h3 className="subheading-2">Why a CAS number isn’t a grade</h3>
<div className="box-11"><p className="text-7">A CAS number identifies a substance. It says nothing about grade or purity.</p>
</div>
<Link className="link-7" href="/insights#cas">Read more<Arrow /></Link></article>
<article className="article-3">
<p className="text-6">Explainer</p>
<h3 className="subheading-2">How to read an <span className="span-5">N-P-K</span> declaration</h3>
<div className="box-11"><p className="text-7">Three numbers state the nutrient content, but two of them are expressed as oxides.</p>
</div>
<Link className="link-7" href="/insights#npk">Read more<Arrow /></Link></article>
<article className="article-3">
<p className="text-6">Explainer</p>
<h3 className="subheading-2">Safety data sheets: who issues them and why it matters</h3>
<div className="box-11"><p className="text-7">The supplier is responsible for the document. A website is not a substitute.</p>
</div>
<Link className="link-7" href="/insights#sds">Read more<Arrow /></Link></article>
</div>
</div>
</section>
<section className="section-6">
<div className="box-5"><div className="box-12"><h2 className="heading-1">Connect with Globalchemcoexporter</h2>
<div><p className="text-8">For general corporate correspondence, please contact us by email.</p>
<Link href="/contact" className="link-9 dk">Contact us<Arrow /></Link></div>
</div>
</div>
</section>
</main>
  );
}
