import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Local dev on the exFAT SSD: macOS writes ._ files into the image cache and the
  // optimiser serves them as broken images. Serve originals locally; production stays optimised.
  images: { unoptimized: process.env.NODE_ENV === 'development' },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // Old static-site addresses keep working.
  async redirects() {
    return ['about', 'sectors', 'quality', 'responsible-trade', 'insights', 'contact', 'legal', 'privacy']
      .map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true }))
      .concat({ source: '/index.html', destination: '/', permanent: true });
  },
};

export default nextConfig;
