import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Insights | Globalchemcoexporter', 'Short explainers on CAS numbers, N-P-K declarations and safety data sheets.', '/insights');

export default function InsightsPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Insights</span></nav>
<div className="box-25"><div><h1 className="title-2">Insights</h1>
<p className="text-12">Short explainers on the language and documents of chemical trade.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/sector-compound.jpg" width="1000" height="750" alt="Blended fertilizer granules in several colours" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2" id="cas">
<div className="box-5"><div className="box-6"><div><h2 className="heading-1">Why a CAS number isn’t a grade</h2>
<p className="review-meta">First published 2026 · Review status: awaiting expert review</p></div>
<div className="box-30"><p className="text-13">A CAS Registry Number is a unique identifier that is assigned to a chemical substance. It removes the confusion that trade names, abbreviations and translations can cause.</p>
<p className="text-13">It does not describe quality. Two consignments with the same number can differ in purity, particle size and physical form. The number also does not show that a substance is approved for a particular use or country. Those points need supplier documents and a regulatory check.</p>
</div>
</div>
</div>
</section>
<section className="section-5" id="npk">
<div className="box-5"><div className="box-6"><div><h2 className="heading-1">How to read an <span className="span-5">N-P-K</span> declaration</h2>
<p className="review-meta">First published 2026 · Review status: awaiting expert review</p></div>
<div className="box-30"><p className="text-13">The three numbers on a compound fertilizer give the percentage by weight of nitrogen, phosphate and potash, in that order. A 15-15-15 grade declares 15% of each.</p>
<p className="text-13">By convention, many countries express phosphorus as P₂O₅ and potassium as K₂O, not as the elements. Some markets use other conventions, so buyers should check which basis a label uses before they compare two grades.</p>
</div>
</div>
</div>
</section>
<section className="section-2" id="sds">
<div className="box-5"><div className="box-6"><div><h2 className="heading-1">Safety data sheets: who issues them and why it matters</h2>
<p className="review-meta">First published 2026 · Review status: awaiting expert review</p></div>
<div className="box-30"><p className="text-13">A safety data sheet describes the hazards of a substance or mixture, with instructions for handling, storage, transport and emergencies. Under the Globally Harmonized System it follows a standard set of 16 sections.</p>
<p className="text-13">The sheet should come from the supplier of the product and match the product, the country and the language of use. Readers should check the revision date and ask the supplier when anything is unclear.</p>
</div>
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
