import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';
import { site } from '@/lib/site';

export const metadata = pageMeta('Quality & Stewardship | Globalchemcoexporter', 'How Globalchemcoexporter approaches substance identity, documentation and stewardship.', '/quality');

export default function QualityPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Quality &amp; stewardship</span></nav>
<div className="box-25"><div><h1 className="title-2">Quality &amp; stewardship</h1>
<p className="text-12">Responsible chemical trade begins with accurate information. We recognize the importance of substance identity, product-specific documentation and the assessment of applicable safety and regulatory requirements.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/sample-jars.jpg" width="1440" height="900" alt="Glass sample jars filled with granules" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><h2 className="heading-5">What we check, and why</h2>
<div><div className="box-27"><h3 className="subheading-3">Identity</h3>
<p className="text-7">Names and abbreviations vary between suppliers. Substance identity is checked against authoritative records and supplier documentation. A CAS number identifies a substance; it does not establish grade, purity or legal status.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Grade and composition</h3>
<p className="text-7">Nutrient content, physical form and particle size vary by supplier, so they are recorded and never assumed.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Documents</h3>
<p className="text-7">Only genuine, current and authorized documents are used. Each has an issuer, a revision and a responsible reviewer.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Regulation</h3>
<p className="text-7">Rules such as chemical registration and classification (for example REACH and CLP in the EU) and national fertilizer registration and labelling depend on the jurisdiction, the product and its use. They are checked for each destination.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Corrections</h3>
<p className="text-7">Changes to product information are recorded, so that a correction can be traced.</p>
</div>
</div>
</div>
</section>
<section className="section-3">
<div className="box-5"><div className="box-12"><div className="box-13" role="img" aria-label="Periodic table tiles for nitrogen, phosphorus and potassium"><div className="box-14"><span className="span-2">7</span><span className="span-3">N</span><span className="span-4">Nitrogen<br />14.007</span></div>
<div className="box-15"><span className="span-2">15</span><span className="span-3">P</span><span className="span-4">Phosphorus<br />30.974</span></div>
<div className="box-16"><span className="span-2">19</span><span className="span-3">K</span><span className="span-4">Potassium<br />39.098</span></div>
</div>
<div><h2 className="heading-2">Information that supports dialogue</h2>
<p className="text-13">Our public communications are intended to support informed corporate dialogue, not replace professional safety or regulatory advice.</p>
<p className="text-13">{site.disclaimer}</p>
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
