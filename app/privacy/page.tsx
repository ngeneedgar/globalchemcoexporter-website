import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('Privacy notice | Globalchemcoexporter', 'How Globalchemcoexporter handles personal data under the Swiss Data Protection Act and, where it applies, the GDPR.', '/privacy');


export default function PrivacyPage() {
  const { address, legal } = site;
  return (
    <main id="main">
      <section className="section-7">
        <div className="box-24">
          <nav className="nav-3" aria-label="Breadcrumb">
            <Link className="link-13" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy notice</span>
          </nav>
          <div className="box-25">
            <div>
              <h1 className="title-2">Privacy notice</h1>
            </div>
            <div className="box-26"><Image className="image-2" src="/images/sector-potash.jpg" width={760} height={570} alt="" sizes="100vw" preload /></div>
          </div>
        </div>
      </section>

      <section className="section-2">
        <div className="box-5">
          <div className="prose">
            <h2>1. Controller</h2>
            <p>
              {site.name}, operated by {legal.entity}, {address.street}, {address.postalCode} {address.city}, {address.country}, UID {legal.uid}.
              Contact: <a href={`mailto:${site.email}?subject=Data%20protection`}>{site.email}</a>, subject &ldquo;Data protection&rdquo;.
              No data protection adviser has been appointed.
            </p>

            <h2>2. Scope and terms</h2>
            <p>
              This notice covers this website and general and product enquiries. &ldquo;Personal data&rdquo; means data relating to an identified or
              identifiable person (Art. 5 lit. a DSG); &ldquo;processing&rdquo; means any handling of such data (Art. 5 lit. d DSG); &ldquo;controller&rdquo;
              means the entity deciding the purpose and means of processing (Art. 5 lit. j DSG).
            </p>

            <h2>3. Processing by purpose</h2>
            <div className="table-scroll">
              <table className="spec-table privacy-table">
                <thead><tr><th scope="col">Purpose</th><th scope="col">Data</th><th scope="col">Retention</th><th scope="col">Legal basis</th></tr></thead>
                <tbody>
                  <tr>
                    <th scope="row">(a) Website delivery and security</th>
                    <td>IP address, timestamp, URL, referrer, browser string, server logs</td>
                    <td>90 days</td>
                    <td>Overriding private interest (Art. 31 DSG); GDPR Art. 6(1)(f)</td>
                  </tr>
                  <tr>
                    <th scope="row">(b) Enquiries and product inquiries</th>
                    <td>Name, email, organisation, message; for product inquiries also phone number (optional), product, quantity, destination, Incoterm and packaging</td>
                    <td>10 years (Art. 958f CO)</td>
                    <td>Contract or contract initiation (Art. 31 DSG); GDPR Art. 6(1)(b) and (f)</td>
                  </tr>
                  <tr>
                    <th scope="row">(c) Marketing</th>
                    <td>Name, email, interest profile</td>
                    <td>6 months after the end of the contract</td>
                    <td>Consent (Art. 6 DSG), which you can withdraw at any time</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              We measure visits with privacy-friendly, aggregated statistics (Vercel Web Analytics and Speed Insights). They do not use cookies
              and do not identify individual visitors.
            </p>

            <h2>4. Cookies</h2>
            <p>
              Cookies are small text files that a website stores in your browser. This website does not set any cookies of its own, and it does not use
              advertising, tracking or social media cookies. For that reason we do not show a cookie banner.
            </p>
            <ul>
              <li>
                <strong>Visit statistics:</strong> Vercel Web Analytics and Speed Insights work without cookies and without identifying individual
                visitors (see section 3).
              </li>
              <li>
                <strong>Map on the contact page:</strong> the map is loaded from OpenStreetMap (see section 5). When the map loads, OpenStreetMap may
                set a short-lived technical cookie that protects its service against abuse. It is not used for advertising or tracking. The OpenStreetMap
                Foundation privacy policy applies to it.
              </li>
              <li>
                <strong>Forms:</strong> the contact and inquiry forms work without cookies. What you enter is sent only when you press the send button.
              </li>
            </ul>
            <p>
              You can delete or block cookies at any time in your browser settings. If we ever introduce cookies that are not strictly necessary, we
              will ask for your consent first and update this notice.
            </p>

            <h2>5. Recipients</h2>
            <ul>
              <li>Hosting: Vercel Inc., United States</li>
              <li>Email delivery for the contact and inquiry forms: Resend (Plus Five Five, Inc.), United States</li>
              <li>IT support</li>
            </ul>
            <p>We have written processing agreements with these providers. We disclose data to authorities only where we are legally obliged to.</p>
            <p>
              The contact page shows a map from OpenStreetMap (OpenStreetMap Foundation, United Kingdom). When that page is opened, your browser
              loads the map directly from OpenStreetMap, which receives your IP address and browser details. See the{' '}
              <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">OpenStreetMap Foundation privacy policy</a>.
            </p>

            <h2>6. Transfers abroad</h2>
            <p>
              Personal data is transferred to the United States for hosting and email delivery, under the Swiss-U.S. Data Privacy Framework where the
              recipient is certified, and otherwise under standard contractual clauses. Transfers to the EU/EEA are covered by Switzerland&apos;s
              adequacy recognition.
            </p>

            <h2>7. Your rights</h2>
            <p>
              You have the right to access, rectification, erasure, restriction, data portability and objection, and to withdraw consent. You can
              complain to the Federal Data Protection and Information Commissioner (FDPIC), Feldeggweg 1, 3003 Bern, or, in the EU, to your national
              supervisory authority.
            </p>

            <h2>8. Obligation to provide data</h2>
            <p>Server logs are created on every visit. Enquiry data is processed only if you write to us.</p>

            <h2>9. GDPR</h2>
            <p>
              Where the GDPR applies (Art. 3(2) GDPR), the legal bases under Art. 6(1) are those listed in section 3, the information required by
              Art. 13 is set out in this notice, and you can exercise your rights under Art. 15–22 GDPR by writing to us, in addition to the FDPIC route.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
