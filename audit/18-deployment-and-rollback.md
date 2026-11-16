# Deployment and rollback

No deployment was done.

Preview: pushing `audit/safe-improvements` would create a Vercel preview (needs owner OK to push). The preview must not receive real enquiries: FormSubmit is hard-wired to the business email, so do not submit forms on the preview unless intended. Confirm the preview is noindex.

Preview checklist:
- home page and hero load
- custom 404 page
- `/terms` still noindex
- form success and error states
- hreflang
- WhatsApp link
- run `npm run check:build-output` against the preview build

Rollback: in the Vercel dashboard, redeploy the previous production deployment. For code, `git revert` the branch commits listed in `14-implementation-log.md`.

A production deploy requires explicit owner approval.

## Preview run, 2026-11-16 (https://dailydeserttour-gknaffm06-daily-desert-tours.vercel.app, target preview, status Ready)
Method: `vercel curl` (deployment protection is ON: anonymous request gets 302). Fetched HTML/headers only; no browser.
| Check | Result |
|---|---|
| Pages return 200 | /, /terms, /privacy, /trip, /contact, /destinations/fes, 8-day Fes tour (EN+IT), Agadir tour, robots.txt, sitemap.xml: PASS |
| Preview not indexable | `X-Robots-Tag: noindex` header present: PASS |
| Security headers | HSTS, nosniff, X-Frame-Options DENY present: PASS |
| Custom 404 | unknown URL -> 404, custom page, single noindex: PASS |
| Old Fes slug | EN and IT both 308 -> new slug; new slug 200: PASS |
| Legacy redirect | /terms-and-conditions -> 308 /terms: PASS |
| /terms, /privacy | still `noindex, follow` (placeholders): as intended |
| Pickup wording | Fes tour shows "Pickup: Your hotel or riad in Fes" (EN) and "Il tuo hotel o riad a Fes" (IT); office address no longer shown in the tour box: PASS |
| Agadir title | "6-Day Desert Tour from Agadir via Marrakech and Merzouga": PASS |
| Canonical + hreflang (8-day Fes tour) | canonical and en/it alternates correct: PASS |
| Sitemap | 140 URLs (= indexable pages in build): PASS |
| WhatsApp / phone / email | wa.me/212666151703, tel:+212666151703, mailto:info@dailydeserttours.com consistent on / and /contact: PASS (number correctness is the owner's to confirm) |
| Hero | first hero image rendered, one preload link: PASS (visual check NOT done) |
| /it/terms | 404 (no Italian terms page exists): expected |
NOT done on the preview: form submit/error states (would email the real address), mobile menu and keyboard checks, visual desktop/mobile review, Lighthouse (protection blocks it), schema validators, side-by-side comparison with the live site.
Note: canonical/hreflang/sitemap URLs point at the production domain (www.dailydeserttours.com), as in the production build.
