# Project discovery

- Framework: Next.js 16.4 (App Router, Turbopack), React 19.2, Tailwind CSS v4, TypeScript 5; npm; ESLint 9.
- Hosting: Vercel (`@vercel/analytics`, `@vercel/speed-insights` in package.json). No `vercel.json`, no `.env*` files in the repo.
- Content: typed TS data files (`src/data/*.ts`), English + Italian. No database, CMS, API routes or server actions.
- Routes (prerendered, from build output): 142 pages (EN + `/it/*`). 34 tours, 7 departure-city pages and 23 blog guides, each in both languages, plus home, about, contact, trip, destinations and blog index pages. `/privacy` and `/terms` exist in English only. Matches the preliminary audit's 34 tours / 7 city collections.
- Forms: client-side POST to the FormSubmit AJAX endpoint (`ContactForm`, `InquiryForm` and the IT versions). WhatsApp: `wa.me/212666151703` from `contactInfo`.
- SEO plumbing: `sitemap.ts` (hreflang alternates, no lastmod by design), `robots.ts` (allow all + sitemap), `public/llms.txt`, JSON-LD via `src/lib/schema.ts`, 30+ legacy WordPress redirects in `next.config.ts`, security headers (HSTS, nosniff, frame deny).
- Git: `master` plus `audit/safe-improvements`; about 143 untracked images in `public/images` (not touched).
- Baseline checks: lint pass; build pass; check:build-output 144 files, 0 issues; validate:tours 0 errors, 1 warning.
- Not inspected (no access): live-site HTTP behaviour (HTTPS/www redirects), Vercel project settings, DNS, the FormSubmit account, Search Console, GA.
