import Link from 'next/link';
import { pageMeta } from '@/lib/meta';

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
<div className="box-26"><img className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" fetchPriority="high" /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><h2 className="heading-1">Use of this website</h2>
<p className="text-13">Information on this website is general corporate information. It does not constitute a safety data sheet, technical specification, regulatory approval or authorization to purchase or use any chemical substance.</p>
</div>
</div>
</section>
</main>
  );
}
