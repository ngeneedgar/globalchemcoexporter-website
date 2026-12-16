import Link from 'next/link';
import { footerNav, site, siteHost } from '@/lib/site';

export default function Footer() {
  const { address } = site;
  return (
    <footer className="footer-1">
      <div className="box-5">
        <div className="box-21">
          <div className="box-22">
            <Link className="link-1" href="/" aria-label="Home">
              <img className="image-1" src="/logo/logo-header.svg" alt={site.logoAlt} width={176} height={61} />
            </Link>
            <p className="text-9">
              {address.street}, {address.postalCode} {address.city}, {address.country}
              <br />
              {site.email}
              <br />
              {siteHost}
            </p>
          </div>
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h2 className="heading-4">{col.heading}</h2>
              {col.links.map((l) => (
                <Link key={l.href} className="link-10" href={l.href}>{l.label}</Link>
              ))}
            </div>
          ))}
        </div>
        <div className="box-23">
          <p className="text-10">{site.disclaimer}</p>
          <p className="text-11 footer-legal">
            <span>© {new Date().getFullYear()} {site.legal.entity}</span>
            <span>{address.street}</span>
            <span>{address.postalCode} {address.city}</span>
            <span>UID {site.legal.uid}</span>
            <span>VAT {site.legal.vat}</span>
            <Link href="/privacy">Privacy</Link>
            <Link href="/legal">Legal</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
