# Globalchemcoexporter website (Next.js)

## Run locally

    npm install --no-bin-links   # the SSD is exFAT, which cannot store symlinks
    npm run dev                  # http://localhost:3000

## Where things live

| Path | Contents |
|---|---|
| `lib/site.ts` | Company name, domain, email, address, navigation. Change details here once. |
| `components/` | Header (with mobile menu), Footer, Arrow icon |
| `app/<page>/page.tsx` | One folder per page, with its title and description |
| `app/globals.css` | All styles. Brand colours are variables at the top. |
| `app/sitemap.ts`, `app/robots.ts` | Generated `sitemap.xml` and `robots.txt` |
| `next.config.ts` | Security headers; redirects from old `.html` addresses |
| `public/` | Images, logos, fonts |

## Deploy on Vercel

Import this folder as a project (Vercel detects Next.js). Until the domain is registered the site
uses the placeholder `https://www.globalchemexporter.com` for canonical links and the sitemap.
When the domain is live, add it under Project → Domains and set `NEXT_PUBLIC_SITE_URL`
(e.g. `https://www.example.com`), or edit `lib/site.ts`.

## Before launch

- Registered legal entity name and register number for the Legal page.
- Lawyer-approved privacy notice in `app/privacy/page.tsx`; then remove `noindex` there and add `/privacy` to `app/sitemap.ts`.
- Expert review of Quality, Sectors and Insights text.
