import Image from 'next/image';
import Link from 'next/link';
import Arrow from '@/components/Arrow';

export const metadata = { title: { absolute: 'Page not found | Globalchemcoexporter' }, description: 'Page not found.' };

export default function NotFound() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Page not found</span></nav>
<div className="box-25"><div><h1 className="title-2">Page not found</h1>
<p className="text-12">The page may have moved, or the address may contain an error.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/hero-hexagons.jpg" width="1800" height="940" alt="Hexagonal glass crystals in green and blue" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><Link className="link-7" href="/">Go to the homepage<Arrow /></Link></div>
</section>
</main>
  );
}
