# Technical SEO third pass - 2026-12-10 (live curl). Score: 86/100 (prev 85, baseline 82)

## Verified
- 35 sampled URLs (32 sitemap, /it, /privacy, /terms): all 200, no redirects, self canonical, 3 hreflang (en/it/x-default), h1=1, lang en/it correct. Sitemap 158 URLs, lastmod on 56.
- /images/* and /_next/image now Cache-Control public, max-age=2592000, SWR=86400 (fixes prior open item 5).
- llms.txt 200 with "Notes for AI assistants" section. Italian "Tangeri" used (70 hits on /it/destinations/tangier).
- Unknown-slug 404s (/trip/xx, /it/trip/xx, /blog/xx, /it/blog/xx): own title/og:title ("Page not found" / "Pagina non trovata"), noindex, CSP present.
- CSP enforced, HSTS preload, XCTO, XFO DENY, Referrer, Permissions-Policy intact. robots.txt Allow / + sitemap. Legacy redirects single 308 (/trip-types/x -> /trip).

## Regressions
- None vs 85. Observation: /privacy and /terms now carry meta robots "noindex, follow" (previous pass listed only canonical); confirm intentional.

## Open issues
Medium
1. Slug-level 404s render <html id="__next_error__"> without lang (noindex; accepted).
2. /it/<unmatched> (e.g. /it/nonexistent, /it/privacy) 404 is lang="en", English title, home og:title (accepted).
3. IT footer links to EN /privacy,/terms; /it/privacy,/it/terms 404; those pages have no hreflang and are noindex.
Low
4. Logo still preloaded as image (all srcset widths) alongside hero preload; competes with LCP.
5. Hero Ken Burns animation on LCP element (not re-verified in CSS).
6. /favicon.ico 404; lastmod missing on 102 sitemap entries; http apex -> https apex -> www is 2 hops; HTML pages Cache-Control max-age=0 (CDN prerender OK).
7. robots.txt minimal (no AI crawler directives; fine if intended).
