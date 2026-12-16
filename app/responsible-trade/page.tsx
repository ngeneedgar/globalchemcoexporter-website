import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Responsible Trade | Globalchemcoexporter', 'The regulatory areas that need review in international chemical trade.', '/responsible-trade');

export default function ResponsibleTradePage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Responsible trade</span></nav>
<div className="box-25"><div><h1 className="title-2">Responsible trade</h1>
<p className="text-12">Requirements vary by substance, grade, jurisdiction and use. We make no blanket statement of compliance, approval or suitability.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/shipping-containers.jpg" width="1440" height="900" alt="Stacked shipping containers" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><h2 className="heading-5">Areas that need review</h2>
<div><div className="box-27"><h3 className="subheading-3">Chemical legislation</h3>
<p className="text-7">Swiss chemical legislation, and EU REACH and CLP where relevant.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Import and export rules</h3>
<p className="text-7">Destination-country import rules, export controls and sanctions.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Transport</h3>
<p className="text-7">Dangerous goods transport rules for the substance and the route.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Fertilizer rules</h3>
<p className="text-7">Registration, labelling and nutrient-declaration rules, including the EU Fertilising Products Regulation where relevant.</p>
</div>
</div>
</div>
</section>
<section className="section-3">
<div className="box-5"><div className="box-6"><h2 className="heading-1">Where to find official guidance</h2>
<div><a className="link-7" href="https://www.bag.admin.ch">Swiss Federal Office of Public Health<Arrow /></a><br /><a className="link-7" href="https://www.seco.admin.ch">Swiss State Secretariat for Economic Affairs<Arrow /></a><br /><a className="link-7" href="https://echa.europa.eu">European Chemicals Agency<Arrow /></a></div>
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
