import Link from 'next/link';
import { site } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Privacy notice | Globalchemcoexporter', 'How Globalchemcoexporter handles personal information.', '/privacy', { noindex: true });

export default function PrivacyPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy notice</span></nav>
<div className="box-25"><div><h1 className="title-2">Privacy notice</h1>
<p className="text-12">How Globalchemcoexporter handles personal information.</p>
</div>
<div className="box-26"><img className="image-2" src="/images/sector-potash.jpg" width="760" height="570" alt="Pink and white mineral crystals" fetchPriority="high" /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><h2 className="heading-1">Notice in preparation</h2>
<p className="text-13">Our privacy notice is being prepared and will be published here after legal review. Until then, for any question about personal information, please contact us at {site.email}.</p>
</div>
</div>
</section>
</main>
  );
}
