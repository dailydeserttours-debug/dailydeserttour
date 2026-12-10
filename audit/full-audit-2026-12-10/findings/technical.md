# Technical SEO findings - dailydeserttours.com (2026-12-10)
Method: curl against production + repo/config inspection. Category score: 82/100.

## PASS
- robots.txt: 200, `User-agent: *` / `Allow: /`, valid Sitemap line (www).
- sitemap.xml: 200, 158 URLs (79 EN + 79 IT), each with en / x-default / it xhtml:link alternates. Sampled 31 sitemap URLs (every 5th): all 200, 0 redirects.
- Canonicals self-referential, absolute, www, no trailing slash (home, /it, /trip/<slug> checked). hreflang en/x-default/it present and reciprocal.
- Status codes: /faq, /privacy-policy, /nonexistent-xyz, /it/nonexistent, /trip/nonexistent, /TRIP all 404. Legacy redirects (/category/x, /feed, /trip-types/foo, /terms-and-conditions, /trip/) all single-hop 308.
- HTTPS/HSTS: max-age=63072000; includeSubDomains; preload. Also X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy. X-Powered-By suppressed.
- Viewport meta present. Fonts preloaded (3 woff2, next/font). Hero image preloaded; below-fold images lazy with correct `sizes`. Static assets `max-age=31536000, immutable`. Pages are prerendered (X-Nextjs-Prerender: 1), full content in HTML (SSG, no CSR dependency). 404 pages carry `noindex`.
- JSON-LD present on home: TravelAgency, WebSite, FAQPage, Country.

## Findings

### Medium
1. **No Content-Security-Policy header.** Evidence: `curl -sI /` shows no CSP. Site loads no third-party scripts (only outbound links: tripadvisor, facebook, instagram, wa.me), so a strict CSP is feasible. Fix: add to `headers()` in `next.config.ts`, e.g. report-only first: `default-src 'self'; img-src 'self' data: blob:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self' https://formsubmit.co; form-action 'self' https://formsubmit.co; frame-ancestors 'none'; base-uri 'self'`. Note inline scripts (lang fix, JSON-LD, Next bootstrap) need nonce or 'unsafe-inline'.
2. **`<html lang="en">` is served for /it/* pages** (verified on /it: raw HTML has lang="en", corrected to "it" only by inline JS). Crawlers that don't execute JS/early parsers and screen readers see the wrong language; Google generally uses hreflang/content but this is a weak signal mismatch. Fix: `src/app/layout.tsx` cannot read the path without dynamic APIs (per CLAUDE.md); option: restructure into route groups with two root layouts ((en)/layout.tsx and it/layout.tsx each rendering their own `<html lang>`), which keeps static generation. Priority medium because of site size (79 IT pages).
3. **`/_next/image` responses use `Cache-Control: public, max-age=0, must-revalidate`** (logo and hero checked), so repeat visits revalidate every image. Fix: in `next.config.ts` `images`, add `minimumCacheTTL: 2678400` (31 days) - it also reduces optimizer transformations/cost on Vercel. Verify header after deploy.
4. **Hero LCP image lacks explicit high priority and is oversized in the fallback.** Preload link exists but `<img>` has no `fetchpriority="high"`; hero uses q=90 (160 KB at w=1920) and a `kenburns` scale animation (`animate-[kenburns_9s...]`) on the LCP element. The `src` fallback is w=3840. Fix: component rendering hero (home `src/app/(main)/page.tsx` / hero component): ensure `priority`/`preload` + `fetchPriority="high"`, lower quality to 75 (qualities list allows it), consider delaying the animation or using opacity-only so LCP is not repainted. Also compress `public/images/hero/hero-3.jpg` (818 KB source).
5. **Two-hop host redirect** (http apex -> https apex -> https www; verified 308, 308, 200). Known/Vercel-set. Mitigation: in Vercel domain settings set www as primary so apex redirects straight to https://www (Vercel then issues one 308 with HSTS-protected http upgrade). Low crawl impact, small TTFB cost for link equity from apex/http backlinks.

### Low
6. **Custom 404 page uses the home title/description** ("Daily Desert Tours | Your Moroccan Adventure Starts With Us"). noindex is correct, but soft-duplicate titles show in crawl tools. Fix: add `export const metadata = { title: "Page not found | Daily Desert Tours", robots: { index: false } }` in `src/app/not-found.tsx`.
7. **/favicon.ico returns 404.** A `<link rel="icon" href="/icon.png...">` exists, but some crawlers/browsers request /favicon.ico directly (Google favicon picks up the link tag, so low impact). Fix: add `src/app/favicon.ico` (or add a 48x48 multiple-of-48 icon; Google prefers >=48px - current is 192px, fine).
8. **Sitemap has no `lastmod`** (only changefreq/priority, both ignored by Google). Fix: `src/app/sitemap.ts` - add `lastModified` from blog `date` / a per-tour updated field; accurate lastmod helps recrawl after the recent content edits.
9. **Case/no-slash variants**: `/TRIP` returns 404 rather than redirecting; `/trip/` correctly 308s. Acceptable; optional redirect for uppercase legacy WP URLs.
10. **Large untracked media in `public/images/`** (many IMG_*.jpeg and an IMG_5227.mov per git status). If committed unoptimized, they bloat deploys and may be reachable at /images/IMG_xxx. Fix: compress/resize, delete .mov or host it externally; only commit referenced images.
11. **robots.txt is minimal**: no AI-crawler policy and no Disallow for `/_next/image`-style or form endpoints. Fine today; add explicit AI bot rules in `src/app/robots.ts` only if policy is desired (llms.txt exists at /llms.txt, 200).

## Not verified / notes
- CWV field data not measured here (existing psi_* JSON files exist in the scratchpad dir but weren't reviewed). Hreflang bulk validation deferred to seo-hreflang skill; spot checks on 3 pages passed.
- Only ~31 of 158 sitemap URLs fetched; all returned 200.
