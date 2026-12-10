# Sitemap and site architecture audit (2026-12-10)

Source: src/app/sitemap.ts; live https://www.dailydeserttours.com/sitemap.xml (158 URLs, 87 KB, 79 EN + 79 IT).

## Validation results
| Check | Result |
|---|---|
| XML valid, under 50k URLs / 50 MB | PASS (158 URLs) |
| All 158 URLs return 200, no redirects | PASS |
| Self-referencing canonical equals sitemap URL (www, https) | PASS (158/158) |
| noindex on any sitemap URL | PASS (0) |
| hreflang reciprocal (en/it/x-default, all alternates in sitemap) | PASS (0 errors) |
| Built HTML vs sitemap | PASS: only _global-error, _not-found, privacy, terms not in sitemap (intended; privacy/terms noindex,follow) |
| /blog/sitemap.xml | 404, correct (doesn't exist) |
| robots.txt | Allow all, points to sitemap.xml; PASS |
| non-www | dailydeserttours.com 308-redirects to www; PASS |
| lastmod | Only 56/158 URLs (blog posts). Valid ISO datetimes. Tours/destinations/static have none (deliberate, honest) |
| changefreq/priority | Present on all 158 (ignored by Google) |

## Findings (by severity)
1. MEDIUM - Italian footer links to 404 pages. Every /it/* page links to /it/privacy and /it/terms, both return 404 (EN /privacy, /terms exist, noindex). Wastes crawl, produces soft-error signals, bad UX. Fix: create src/app/it/privacy/page.tsx and src/app/it/terms/page.tsx (noindex like EN), or make the footer (src/components/Footer.tsx, footerLinks in src/data/site.ts) point to the EN /privacy,/terms for lang=it. Don't add to sitemap while noindex.
2. LOW - priority and changefreq emitted on all 158 URLs (src/app/sitemap.ts lines 8-15, 23, 29, 41, 49, ...). Google ignores them; harmless bloat. Remove optional.
3. LOW - lastmod coverage partial. Blog lastmod uses post.date (publish date, not last modification), so it may under-report updates. Recent commits edited tour pages (e.g. Overview paragraphs) with no lastmod signal. Optional fix: add an `updated` field to Tour/BlogPost in src/data/tours.ts / blog.ts and emit it; don't stamp build time.
4. LOW - Thin inbound linking on a few blog posts. Fewest internal inbound links (2 each, versus a site minimum of 3 for tours): blog/unique-cultural-experiences-in-morocco (EN+IT), and IT only: 15-things-to-do-in-marrakech-and-around, explore-the-best-of-morocco-top-tours-for-every-type-of-traveler, best-time-to-visit-morocco, moroccan-cuisine-dishes-to-try, sahara-desert-safety-heat-sun-tips. Fix: link from related posts/tour pages (scoring in src/lib/related.ts and trip/[slug]/page.tsx scoredPosts).
5. INFO - Hreflang is sitemap-only plus (confirm) page-level alternates; all consistent. x-default points to EN. OK.

## Orphans and click depth
- No orphans: every sitemap URL is linked from at least 2 other crawled pages (crawl of all 158 pages).
- Depth from EN home: 22 URLs at depth 1, 78 at depth 2, 57 at depth 3 (Italian tour/blog/destination pages via /it -> /it/trip), 1 at depth 0. Max depth 3. Good.
- Only non-sitemap internal link targets: /privacy, /terms, /it/privacy (404), /it/terms (404).

## Internal link structure
- Tour pages: avg 7.5 links to other tours (related), 3.0 to blog posts; none with 0 blog links.
- Blog posts: avg 7.2 links to tours (min 5), 4.1 to other posts.
- Tour -> destination link built via departureCity slugified in trip/[slug]/page.tsx line ~254; all destination pages return 200 and are linked. Data-file inline links: 42 to /trip, 5 contact, 4 destinations, 4 blog (all from blog.ts/blog.it.ts, check-links.mjs covers breakage).
- Quality gate: no programmatic location-page issue flagged; destination pages are derived per departure city (7 pages x2 locales, below the 30 threshold per locale); keep unique intro copy via destinationContent.
