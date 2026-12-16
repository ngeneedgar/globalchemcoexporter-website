import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import CopyEmail from '@/components/CopyEmail';
import LocationMap from '@/components/LocationMap';
import Link from 'next/link';
import { site, siteHost } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Contact Globalchemcoexporter', 'Contact Globalchemcoexporter by email.', '/contact');

export default function ContactPage() {
  return (
<main id="main">
<section className="section-7">
<div className="box-24">
<nav className="nav-3" aria-label="Breadcrumb">
<Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
<div className="box-25"><div><h1 className="title-2">Contact</h1>
<p className="text-12">For general corporate correspondence, please contact us by email or with the form below.</p>
</div>
<div className="box-26"><Image className="image-2" src="/images/hero-hexagons.jpg" width="1800" height="940" alt="Hexagonal glass crystals in green and blue" sizes="100vw" preload /></div>
</div>
</div>
</section>
<section className="section-2">
<div className="box-5"><div className="box-6"><h2 className="heading-1">Write to us</h2>
<div><div className="box-27"><h3 className="subheading-3">Address</h3>
<p className="text-7">{site.name}<br />{site.address.street}<br />{site.address.postalCode} {site.address.city}, {site.address.country}</p>
</div>
<div className="box-27"><h3 className="subheading-3">Email</h3>
<p className="text-7 email-row"><a className="link-14" href={`mailto:${site.email}`}>{site.email}</a><CopyEmail email={site.email} /></p>
</div>
<div className="box-27"><h3 className="subheading-3">Website</h3>
<p className="text-7">{siteHost}</p>
</div>
</div>
</div>
</div>
</section>
<section className="section-3" aria-labelledby="find-heading">
<div className="box-5"><div className="box-6"><div><h2 className="heading-1" id="find-heading">Find us</h2>
<p className="text-2 form-intro">{site.address.street}, {site.address.postalCode} {site.address.city}, {site.address.country}</p></div>
<LocationMap address={`${site.address.street}, ${site.address.postalCode} ${site.address.city}`} query={`${site.address.street}, ${site.address.postalCode} ${site.address.city}, ${site.address.country}`} />
</div>
</div>
</section>
<section className="section-2" aria-labelledby="send-heading">
<div className="box-5"><div className="box-6"><div><h2 className="heading-1" id="send-heading">Send a message</h2>
<p className="text-2 form-intro">For general corporate enquiries. We do not take orders or quote prices through this form.</p></div>
<ContactForm />
</div>
</div>
</section>
</main>
  );
}
