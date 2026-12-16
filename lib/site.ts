// Company details used across the whole site. Change them here once.
export const site = {
  name: 'Globalchemcoexporter',
  logoAlt: 'Globalchemco Exporter',
  // Placeholder until the domain is registered. Set NEXT_PUBLIC_SITE_URL in Vercel to override.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.globalchemexporter.com',
  email: 'info@globalchemexporter.com',
  address: {
    street: 'Rosentalstrasse 67',
    postalCode: '4058',
    city: 'Basel',
    country: 'Switzerland',
    countryCode: 'CH',
  },
  disclaimer:
    'Information on this website is general corporate information. It does not constitute a safety data sheet, technical specification, regulatory approval or authorization to purchase or use any chemical substance.',
};

export const siteHost = site.url.replace(/^https?:\/\//, '');

export const mainNav = [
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
    { href: '/sectors', label: 'Chemical sectors' },
    { href: '/quality', label: 'Quality & stewardship' },
    { href: '/responsible-trade', label: 'Responsible trade' },
  ] },
  { heading: 'Legal', links: [
    { href: '/legal', label: 'Legal notice' },
    { href: '/privacy', label: 'Privacy notice' },
  ] },
];
