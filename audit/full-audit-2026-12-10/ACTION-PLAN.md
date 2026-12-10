# Action Plan (2026-12-10)

"Owner" = needs facts or approval only the business owner can give. Never invent prices, names, reviews, licence numbers or dates.

## Phase 1: Critical (this week)
1. **[Owner]** Publish real /privacy and /terms (draft in `audit/19-legal-drafts-for-owner.md`); add Italian versions or point the IT footer to the English pages (fixes the /it/privacy and /it/terms 404s).
2. **[Owner]** Confirm what every tour includes. The featured 3-day Marrakech-Merzouga tour lists only 3 meal lines; several others omit transport or camp. Then fix `included` in `tours.ts` and `tours.it.ts`.
3. **[Owner]** Decide on a price signal ("from X per person" or "price on request, quote within X hours") and on booking terms (deposit, cancellation, reply time).
4. **[Owner]** Correct the backdated publish dates on 12 blog posts, or confirm they are right.
5. **[Owner]** Identity and trust: named founder/team with photos, founding year, tourism licence number, real reviews with sources; source or remove "+1000 Happy Clients".

## Phase 2: High (weeks 2-3)
6. Fix the Italian blog links that point to English /trip pages (`renderRichText` with `localizeHref`, or edit the data).
7. Add the owner's real photos with descriptive alt text; replace upscaled 600-700 px tour heroes with 1600 px sources.
8. **[Owner facts]** Add unique facts to the thinnest tours (drive hours/km, camp standard, best season, who it suits) and make 2 of 5 FAQs tour-specific. Start with the four newest tours, then the six unindexed ones.
9. Fix the tour hero LCP: fetchpriority, quality 75, smaller source for hero-3.jpg; set `images.minimumCacheTTL`; drop the logo preload.
10. Remove the "small-group" wording that contradicts the private-only offer.
11. Build a Merzouga / Erg Chebbi hub page (EN + IT).

## Phase 3: Medium (month 2)
12. Hand-write tour and destination meta descriptions; fix `.slice(0,160)` cutoffs; shorten remaining long titles.
13. Add a Content-Security-Policy (report-only first); give the 404 page its own title; add /favicon.ico.
14. Fix `<html lang>` on /it pages via separate root layouts.
15. Schema: add TouristTrip `duration`/`@id`/offers (only with a real price), TravelAgency geo/contactPoint, fix the Tripadvisor and Facebook `sameAs` URLs, named blog author.
16. Expand the five November posts and add numbers, official sources and comparison tables.
17. Regenerate `/llms.txt` from tour and blog data.
18. Add `lastModified` to tours, destinations and static pages from real edit dates.
19. Italian native-speaker pass (tu/voi consistency, sentence-case headings, literal translations).

## Phase 4: Monitoring
20. Search Console: submit /sitemap.xml on the www property, remove /blog/sitemap.xml, request indexing for the six tour pages, validate the redirect report.
21. Run PageSpeed Insights with an API key for real LCP/INP/CLS numbers.
22. Run `/seo setup` to enable Google data, screenshots and backlink checks, then re-audit in 4-6 weeks.
23. Correct the CLAUDE.md note on `getRelatedTours`.
