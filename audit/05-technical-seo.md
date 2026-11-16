# Technical SEO (source + local build; the live site was NOT crawled)

Data: `02-url-inventory.csv` (142 prerendered pages).

| Check | Result | Status |
|---|---|---|
| Canonical on every page | present on all 142 | CONFIRMED ok |
| Indexability | 140 indexable; `/privacy` and `/terms` are noindex (placeholder policy) | CONFIRMED, intentional |
| Single H1 | exactly 1 on all 142 | CONFIRMED ok |
| hreflang | 140 pages carry EN/IT alternates; the 2 noindex pages carry none; sitemap alternates match | CONFIRMED ok (genuine IT pages exist) |
| Duplicate titles/descriptions | none (check-seo.mjs) | CONFIRMED ok |
| Title length | 120 pages over 60 chars including the brand suffix; tour titles up to 97 | CONFIRMED; the wording is owner content |
| Description length | blog and destination pages 164-187 chars (may truncate); /trip 206; /privacy 38; /terms 57 | CONFIRMED, low |
| Internal links | all `[label](/path)` data links resolve (check-links.mjs) | CONFIRMED ok |
| 404 handling | custom 404 returns 404 + noindex (added on this branch) | FIXED, verified locally |
| Legacy redirects | 308 permanent; /terms-and-conditions verified | CONFIRMED ok (sampled) |
| Sitemap | excludes noindex pages; omits lastmod deliberately (no real per-page dates) | OK |
| robots.txt | allow all + sitemap; no AI-crawler rules | unchanged; a policy change needs approval |
| Orphans | every tour is reachable from its city page and /trip (derived data); not crawl-tested | NOT FULLY VERIFIED |
| HTTPS / www / trailing slash on the live site | crawled: http and apex 308 to https://www, trailing slash 308 (see update below) | CONFIRMED ok |
| Slug issue | `3-days-desert-tour-from-fes-to-merzouga` vs title "to Marrakech via Merzouga" | OWNER APPROVAL REQUIRED |

## Update: live-site crawl (read-only, 2026-11-16)
http and apex domain -> 308 to https://www (HTTPS + www enforced); /trip/ (trailing slash) -> 308; unknown URL -> 404; /terms-and-conditions -> 308. Live sitemap lists 140 URLs; all 140 return 200 with no redirects in the sample. robots.txt: allow all + sitemap. The live site still runs the old code: old Fes slug 200, new slug 404 until this branch is deployed.
