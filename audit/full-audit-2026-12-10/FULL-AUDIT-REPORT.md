# Full SEO Audit: www.dailydeserttours.com (2026-12-10)

**Business type:** private Morocco desert tour operator (no storefront), EN + IT, ~162 static pages on Next.js 16 / Vercel.
**Overall SEO Health Score: 69 / 100** (weighted from the category scores below).

| Category | Weight | Score | Source |
|---|---|---|---|
| Technical SEO | 22% | 82 | findings/technical.md |
| Content Quality | 23% | 54 | findings/content.md |
| On-Page SEO | 20% | 68 | findings/content.md |
| Schema / Structured Data | 10% | 68 | findings/schema.md |
| Performance (CWV) | 10% | 80 (estimate) | findings/performance.md |
| AI Search Readiness | 10% | 63 | findings/geo.md |
| Images | 5% | 68 (estimate) | findings/performance.md |

Separate scores: SXO gap 47/100 (findings/sxo.md); E-E-A-T composite 40/100. Sitemap/architecture: clean except one defect (findings/sitemap.md).

## Limits of this audit
- The claude-seo helper runtime is not installed, so no screenshots, mobile visual test, Google API data (indexing, traffic, field CWV), backlink or drift analysis.
- PageSpeed Insights returned a daily-quota error on every call: Performance and Images scores are static-analysis estimates, with no measured LCP/INP/CLS.
- No Search Console ranking data was available to the SXO review.
- The content review measured the local build, which includes commit 4e4de3c.

## Technical SEO (82): no Critical or High issues
Passes: robots.txt, 158-URL sitemap (all 200, no redirects, no noindex, reciprocal hreflang with x-default), self-referencing www canonicals, single-hop legacy redirects, 404 handling, HSTS and other security headers, server-rendered HTML.
Open (Medium): no Content-Security-Policy; `<html lang="en">` in raw HTML of /it pages (script fixes it client-side); `/_next/image` served with max-age=0; home hero image lacks fetchpriority, is q=90 and 818 KB source; bare-domain http takes 2 hops (Vercel setting).
Low: 404 page reuses home title; /favicon.ico 404; sitemap lastmod only on blog posts.

## Sitemap and architecture
All 158 URLs healthy; no orphans; max click depth 3. **Defect (Medium): every /it page footer links to /it/privacy and /it/terms, which return 404.**

## Content quality (54) and on-page (68)
Critical: /privacy and /terms are live placeholder text; 12 blog posts carry 2023-2025 dates for copy written in 2026; the business is not verifiable on-site (no named people, founding year, licence number, reviews; "+1000 Happy Clients" unsourced).
High: tour pages have 30-45% shared boilerplate; the four newest tours are the thinnest (~172-237 unique words); overview paragraphs added on 2026-12-10 only restate the itinerary; no prices; owner photos unused and ~1,186 of 1,190 content images have empty alt text; 5 Italian blog posts link to English /trip pages; destination pages thin/templated (Tangier copy is wrong); a post says "small-group and private" while everything else says private only.
Medium: templated or truncated meta descriptions (tour descriptions end in "…", destination descriptions cut mid-word); dense sentences and repeated AI-style phrasing; five November posts short; no named blog author; Italian register/phrasing issues (tu vs voi, literal translations).

## Schema (68)
Valid JSON-LD, no duplicates. Gaps: TouristTrip has no offers/duration/@id; TravelAgency lacks geo, contactPoint, priceRange; sameAs includes a Tripadvisor listing filed under Casablanca (business is in Fes) and a tracking-parameter Facebook URL; FAQPage rich results are retired (no SERP value); BlogPosting author is the Organization.

## Performance and images (estimates)
Home JS ~195 KB gzip; fonts and hero configured well; no third-party scripts. ~37 of 46 tour hero sources are only 600-700 px wide and upscaled; empty alt text almost everywhere; no long Cache-Control on /images or /_next/image.

## AI search readiness (63)
Crawlers can read everything and /llms.txt exists but is outdated (9 of 38 tours). Few quotable facts and numbers; no named people; Tripadvisor location conflict; thin November posts.

## SXO (47)
Search results for the sampled queries are almost entirely booking platforms showing price, rating, cancellation terms, camp type and pickup time. Our tour pages show none of these. No Merzouga landing page exists. **The featured 3-day Marrakech-Merzouga tour lists only three meal lines under "What's Included"**, and the auto-generated FAQ promises more below.

## Note on CLAUDE.md
The content review said CLAUDE.md is wrong about `getRelatedTours`. Verified: `getRelatedTours` ranks by same city then similar duration. `overlapScore` (src/lib/related.ts) is used for related blog posts and the trip/blog page components. CLAUDE.md's wording should be corrected.
