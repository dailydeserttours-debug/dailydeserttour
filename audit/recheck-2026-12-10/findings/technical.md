# Technical SEO recheck - 2026-12-10 (live curl evidence). Score: 85/100 (baseline 82)

## Verified improved
- CSP enforced (Content-Security-Policy on 200 and 404 responses); no CSP-breaking resources seen on home (no third-party src/href; Google Maps frame allowed).
- <html lang> correct in static HTML: EN pages lang="en", /it/* lang="it" (all 32 sampled sitemap URLs; 200, 0 redirects, self canonical, h1=1).
- hreflang en / x-default / it present (rendered as hrefLang in HTML, valid), also in sitemap (158 URLs).
- /llms.txt 200, generated. Legacy /category /tag /feed /author /trip-types /terms-and-conditions /trip/ -> single 308. /privacy and /terms 200 with self canonical.
- Hero: fetchPriority=high on img and preload, q=80. Static chunks immutable 1yr. Sitemap now has lastmod on 56 of 158 entries (blog only).
- 404 title now "Page not found"/"Pagina non trovata", noindex present everywhere.

## Not as claimed / regressions
1. (Medium) Slug-level 404s (/trip/x, /it/trip/x, /blog/x, /it/blog/x) render `<html id="__next_error__">` with NO lang attribute, and carry home og:title/og:url/og:image (og:url = homepage). noindex is present, so low index risk, but lang is missing.
2. (Medium) Global-not-found 404 for unknown paths (/it/nonexistent) serves lang="en" and English title, so IT 404s are mislabeled.
3. (Medium) Footer links /privacy and /terms on /it point to EN pages; /it/privacy and /it/terms return 404 (no IT versions, contrary to "both locales"). Privacy/terms not in sitemap.
4. (Low) Logo still preloaded on home (link rel=preload as=image logo.png, all srcset widths) - claim "no longer preloaded" is false. Competes with hero LCP.
5. (Low) /_next/image still returns Cache-Control: public, max-age=0, must-revalidate even though next.config.ts has minimumCacheTTL 30d (first-hand: hero w=1920). This is Vercel's browser-facing header; CDN caching works (x-vercel-cache HIT) - browsers still revalidate. Only fix is to serve static images with long-cache headers rather than via the optimizer, or accept.
6. (Low) Hero still has kenburns animation on LCP element, src fallback w=3840.
7. (Low) /favicon.ico 404; lastmod missing for 102 entries (tours, pages, destinations, IT); http apex -> https apex -> www still 2 hops; /TRIP 404.
8. Positive: /public untracked IMG_*.jpeg/.mov not reachable (404 on /images/IMG_0008.jpeg, IMG_5227.mov).

## Unchanged from baseline
robots.txt minimal (Allow /, sitemap line valid). HSTS preload, XCTO, XFO, Referrer, Permissions policies present.
