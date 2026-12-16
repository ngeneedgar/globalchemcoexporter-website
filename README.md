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

## Contact form

`components/ContactForm.tsx` posts to `app/api/contact/route.ts`, which sends the message through
[Resend](https://resend.com). Spam protection: a hidden honeypot field, a minimum fill time, and a
per-IP limit of 5 messages per 10 minutes. Set these in Vercel → Project → Settings → Environment Variables:

| Variable | Required | Value |
|---|---|---|
| `RESEND_API_KEY` | yes | API key from Resend |
| `CONTACT_TO` | no | Inbox that receives messages (default: `info@` from `lib/site.ts`) |
| `CONTACT_FROM` | after domain | Verified sender, e.g. `Website <web@yourdomain.com>` |

Until a domain is verified in Resend, messages come from `onboarding@resend.dev` and Resend only
delivers them to the email address of the Resend account owner, so set `CONTACT_TO` to that address.
Without a key the form tells visitors to email the company directly.

## Before launch

- Registered legal entity name and register number for the Legal page.
- Lawyer-approved privacy notice (it must now also cover contact-form messages and Resend as a processor) in `app/privacy/page.tsx`; then remove `noindex` there and add `/privacy` to `app/sitemap.ts`.
- Expert review of Quality, Sectors and Insights text.
