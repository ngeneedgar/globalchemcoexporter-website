import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('About Globalchemcoexporter', 'The mission, vision and values of Globalchemcoexporter.', '/about');

export default function AboutPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About us</span></nav>
<div className="box-25"><div><h1 className="title-2">About us</h1>
<p className="text-12">Globalchemcoexporter operates in the international chemical sourcing and export sector. Our business philosophy is grounded in integrity, technical understanding and responsible commercial relationships.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/hero-hexagons.jpg" width="1800" height="940" alt="Hexagonal glass crystals in green and blue" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><div><h2 className="heading-2">Our mission</h2>
<p className="text-13">Our mission is to support responsible international chemical trade through transparent communication, scientific product identification and attention to applicable quality, safety and regulatory requirements.</p>
</div>
<div><h2 className="heading-2">Our vision</h2>
<p className="text-13">To become a trusted international name in chemical sourcing, recognized for integrity, technical competence and responsible business practices.</p>
</div>
</div>
</div>
</section>
<section className="section-3">
<div className="box-5"><h2 className="heading-5">Our values</h2>
<div><div className="box-27"><h3 className="subheading-3">Integrity</h3>
<p className="text-7">Accurate and transparent communication.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Technical discipline</h3>
<p className="text-7">Attention to scientific terminology and documentation.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Responsibility</h3>
<p className="text-7">Respect for safety, environmental protection and applicable laws.</p>
</div>
<div className="box-27"><h3 className="subheading-3">Professionalism</h3>
<p className="text-7">Clear communication and accountable business practices.</p>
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
