import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Chemical Industry Sectors | Globalchemcoexporter', 'An overview of nitrogen, phosphate, potash and compound fertilizer sectors.', '/sectors');

export default function SectorsPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Chemical sectors</span></nav>
<div className="box-25"><div><h1 className="title-2">Chemical sectors</h1>
<p className="text-12">Explore the scientific and industrial sectors represented in our company’s portfolio framework. Product classifications and commercial eligibility are subject to technical and regulatory review.</p>
</div>
<div className="box-26"><img className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" fetchPriority="high" /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-28"><div className="box-12"><div className="box-29"><img className="image-2" src="/images/sector-nitrogen.jpg" width="760" height="570" alt="White fertilizer granules" loading="lazy" /></div>
<div><h2 className="heading-6">Nitrogen</h2>
<p className="text-4">Nitrogen compounds support leaf and stem growth in crops and feed a wide range of industrial processes.</p>
<p className="text-13">Products in this group are usually supplied as small white prills or granules.</p>
</div>
</div>
<div className="box-12"><div className="box-29"><img className="image-2" src="/images/sector-phosphate.jpg" width="1000" height="750" alt="Dark grey fertilizer granules" loading="lazy" /></div>
<div><h2 className="heading-6">Phosphate</h2>
<p className="text-4">Phosphates carry phosphorus, an element that plants need for roots, energy transfer and seed formation.</p>
<p className="text-13">They are usually supplied as granules. The colour depends on the source rock and the process.</p>
</div>
</div>
<div className="box-12"><div className="box-29"><img className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" loading="lazy" /></div>
<div><h2 className="heading-6">Potash</h2>
<p className="text-4">Potash is the common name for potassium salts, which help plants to regulate water.</p>
<p className="text-13">Potash is mined or recovered from brine. Natural iron traces give some grades a pink or red colour.</p>
</div>
</div>
<div className="box-12"><div className="box-29"><img className="image-2" src="/images/sector-compound.jpg" width="1000" height="750" alt="Blended fertilizer granules in several colours" loading="lazy" /></div>
<div><h2 className="heading-6">Compound fertilizers</h2>
<p className="text-4">Compound fertilizers combine nitrogen, phosphorus and potassium in stated ratios.</p>
<p className="text-13">Each ratio is a separate grade with its own composition, so the nutrient declaration matters more than the appearance.</p>
</div>
</div>
</div>
</div>
</section>
<section className="section-3">
<div className="box-5"><div className="box-6"><h2 className="heading-1">How to use this overview</h2>
<p className="text-13">These sector descriptions are general and educational. They are not a product catalogue, and they do not indicate stock, grade, permitted use or legal availability.</p>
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
