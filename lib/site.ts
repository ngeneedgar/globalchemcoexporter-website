// Company details used across the whole site. Change them here once.
export const site = {
  name: 'Globalchemcoexporter',
  logoAlt: 'Globalchemco Exporter',
  // Live domain. NEXT_PUBLIC_SITE_URL in Vercel overrides it (e.g. for staging).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.globalchemcoexporter.com',
  email: 'info@globalchemcoexporter.com',
  address: {
    street: 'Rosentalstrasse 67',
    postalCode: '4058',
    city: 'Basel',
    country: 'Switzerland',
    countryCode: 'CH',
  },
  legal: {
    entity: 'Globalchemco Ltd',
    legalForm: 'a private limited company (GmbH)',
    register: 'commercial register of the Canton of Basel-Stadt',
    uid: 'CHE-621.926.771',
    vat: 'CHE-621.926.771 MWST',
    representative: 'Shawn Davis Roland',
    registerOffice: 'Handelsregisteramt Basel-Stadt, Spiegelgasse 12, 4051 Basel',
  },
  disclaimer:
    'Information on this website is general corporate information. It does not constitute a safety data sheet, technical specification, regulatory approval or authorization to purchase or use any chemical substance.',
};

export const siteHost = site.url.replace(/^https?:\/\//, '');

export const mainNav = [
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/sectors', label: 'Sectors' },
  { href: '/quality', label: 'Quality' },
  { href: '/responsible-trade', label: 'Responsible trade' },
  { href: '/insights', label: 'Insights' },
];

export const footerNav = [
  { heading: 'Company', links: [
    { href: '/about', label: 'About us' },
    { href: '/insights', label: 'Insights' },
    { href: '/contact', label: 'Contact' },
  ] },
  { heading: 'Our work', links: [
    { href: '/products', label: 'Fertilizer products' },
    { href: '/sectors', label: 'Fertilizer sectors' },
    { href: '/quality', label: 'Quality & stewardship' },
    { href: '/responsible-trade', label: 'Responsible trade' },
  ] },
  { heading: 'Legal', links: [
    { href: '/legal', label: 'Legal notice' },
    { href: '/privacy', label: 'Privacy notice' },
  ] },
];
