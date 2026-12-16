import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Fertilizer Sectors | Globalchemcoexporter', 'Our scope: fertilizers and fertilizer raw materials in four groups: nitrogen, phosphate, potash and compound fertilizers.', '/sectors');

export default function SectorsPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Fertilizer sectors</span></nav>
<div className="box-25"><div><h1 className="title-2">Fertilizer sectors</h1>
<p className="text-12">Our activity covers fertilizers and fertilizer raw materials, in four groups: nitrogen, phosphate, potash and compound fertilizers.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-28"><div className="box-12"><div className="box-29"><Image className="image-2" src="/images/sector-nitrogen.jpg" width="760" height="570" alt="White fertilizer granules" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div><h2 className="heading-6">Nitrogen</h2>
<p className="text-4">Nitrogen fertilizers support leaf and stem growth in crops. Our range covers urea and ammonium sulphate.</p>
<p className="text-13">Products in this group are usually supplied as small white prills or granules.</p>
</div>
</div>
<div className="box-12"><div className="box-29"><Image className="image-2" src="/images/sector-phosphate.jpg" width="1000" height="750" alt="Dark grey fertilizer granules" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div><h2 className="heading-6">Phosphate</h2>
<p className="text-4">Phosphates carry phosphorus, an element that plants need for roots, energy transfer and seed formation. Our range covers diammonium phosphate (DAP) and monoammonium phosphate (MAP).</p>
<p className="text-13">They are usually supplied as granules. The colour depends on the source rock and the process.</p>
</div>
</div>
<div className="box-12"><div className="box-29"><Image className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div><h2 className="heading-6">Potash</h2>
<p className="text-4">Potash is the common name for potassium salts, which help plants to regulate water. Our range covers potassium chloride, also called muriate of potash (KCl/MOP).</p>
<p className="text-13">Potash is mined or recovered from brine. Natural iron traces give some grades a pink or red colour.</p>
</div>
</div>
<div className="box-12"><div className="box-29"><Image className="image-2" src="/images/sector-compound.jpg" width="1000" height="750" alt="Blended fertilizer granules in several colours" sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw" /></div>
<div><h2 className="heading-6">Compound fertilizers</h2>
<p className="text-4">Compound fertilizers (NPK) combine nitrogen, phosphorus and potassium in stated ratios.</p>
<p className="text-13">Each ratio is a separate grade with its own composition, so the nutrient declaration matters more than the appearance.</p>
</div>
</div>
</div>
</div>
</section>
<section className="section-3">
<div className="box-5"><div className="box-6"><h2 className="heading-1">How to use this overview</h2>
<p className="text-13">These descriptions are general. For typical specifications of each product, see our <Link className="link-14" href="/products">fertilizer products</Link>. Specifications, availability and permitted use are confirmed per contract and destination.</p>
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
