import Image from 'next/image';
import Link from 'next/link';
import { pageMeta } from '@/lib/meta';
import { site } from '@/lib/site';
import { products } from '@/lib/products';

export const metadata = pageMeta('Legal notice | Globalchemcoexporter', 'How to use the information on this website.', '/legal');

export default function LegalPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Legal notice</span></nav>
<div className="box-25"><div><h1 className="title-2">Legal notice</h1>
<p className="text-12">How to use the information on this website.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><h2 className="heading-1">Legal information</h2>
<div>
<p className="text-13">{site.name} is operated by {site.legal.entity}, {site.legal.legalForm} entered in the {site.legal.register}.</p>
<dl className="legal-list">
<div><dt>Registered office</dt><dd>{site.address.street}, {site.address.postalCode} {site.address.city}, {site.address.country}</dd></div>
<div><dt>Commercial register</dt><dd>Canton of Basel-Stadt · UID {site.legal.uid}</dd></div>
<div><dt>Represented by</dt><dd>{site.legal.representative}</dd></div>
<div><dt>VAT registered</dt><dd>Yes ({site.legal.vat})</dd></div>
<div><dt>Contact</dt><dd><a className="link-14" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
<div><dt>Content responsibility</dt><dd>{site.legal.entity}</dd></div>
</dl>
<p className="text-13">The register extract is available from the {site.legal.registerOffice}.</p>
</div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><h2 className="heading-1">Use of this website</h2>
<p className="text-13">Information on this website is general corporate information. It does not constitute a safety data sheet, technical specification, regulatory approval or authorization to purchase or use any chemical substance.</p>
<h3 className="subheading-1" id="image-credits" style={{ marginTop: 32 }}>Image credits</h3>
<ul className="text-13">{products.filter((p) => p.image.credit).map((p) => <li key={p.slug}>{p.name}: <a href={p.image.creditUrl} rel="noopener">{p.image.credit}</a></li>)}</ul>
</div>
</div>
</section>
</main>
  );
}
