# Sitemap + architecture third pass (2026-12-10)

Method: live fetch of sitemap.xml and all 158 URLs (batches of 5, 1s gap, redirects not followed). Link graph recounted from built HTML (.next/server/app, commit dab2909). "Content inbound" = anchors inside <main> from other sitemap pages (includes blog index); "total inbound" adds header/footer/language switcher.

## Pass/fail
- Sitemap XML valid, 158 URLs: PASS
- 158/158 return 200, zero 3xx: PASS
- Canonical equals sitemap URL on all: PASS
- No noindex (meta or X-Robots-Tag) on any sitemap URL: PASS
- html lang: en on EN, it on /it/*: PASS
- Single H1 per page, no duplicate titles: PASS
- hreflang en / it / x-default in rendered HTML, matching sitemap, reciprocal: PASS (158/158)
- Orphans: none (min content inbound 2, min total inbound 3): PASS
- Crawl depth: home 0, 21 at depth 1, 57 at depth 2 (hist from / and /it identical; max 2, was 3): PASS
- Internal links to non-sitemap URLs: only /privacy and /terms (200, noindex,follow): PASS
- Built HTML vs live parity: all 158 built files exist: PASS

## Improvements vs second pass
- EN unique-cultural-experiences: content inbound 4 (total 5), was 2. Fixed.
- Italian posts: no IT post is at 2 total inbound now; min total 3. IT posts from other posts/trips: all but one have >=1.
- Crawl depth max 2 (previously 3).
- All 76 trip pages link to at least one blog post.
- Min total inbound for any URL: 3 (was 2).

## Regressions
- None found.

## Remaining issues
Medium
- Thin inbound on 7 posts (content inbound 2 = blog index + one other page): IT 15-things-to-do-in-marrakech, IT from-casablanca-to-the-sahara-itinerary-options, IT what-to-pack-for-a-sahara-desert-camp-night; EN explore-the-best-of-morocco, best-time-to-visit-morocco, morocco-desert-tour-packing-list, solo-female-travel-morocco.
- IT from-casablanca-to-the-sahara-itinerary-options has 0 inbound from other posts (only blog index + 1 non-post page). EN 15-things-to-do-in-marrakech also 0 inbound from posts (8 total via trips/destinations, so low risk).
Low
- /about and /it/about have only 2 content (non-nav) inbound; fine, they are in the global footer/header (79 total).
- Several trips at content inbound 2-3 (e.g. IT 5-days-tour-from-fes-to-marrakech, EN 3-days-private-desert-tour-from-marrakech-to-fes, EN/IT immerse-yourself-in-morocco-9-days, IT 10-day-morocco-desert-adventure). Not orphans.
- IT footer links to English-only /privacy, /terms; /it/privacy and /it/terms return 404 (not linked).
- lastmod present only on 56 blog URLs; tours, destinations, static pages lack it.
- 404 page lang always "en" (cosmetic, noindex).
Info
- priority/changefreq still emitted on every URL (ignored by Google; can drop).
