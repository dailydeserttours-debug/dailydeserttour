# GEO / AEO and structured data (source inspection; external validators NOT run)

Built HTML carries about 5 JSON-LD blocks on most pages. Types in use: TravelAgency (with PostalAddress and OpeningHoursSpecification), WebSite, BreadcrumbList, FAQPage, AboutPage, TouristTrip (tours), TouristDestination (cities), BlogPosting.

- No Offer/price, aggregateRating or review markup anywhere (the tour data has no prices): consistent with the rule not to invent.
- Organization `sameAs` excludes the generic Google share link. There is a single business entity, from one source (`contactInfo`).
- `check-jsonld.mjs` (valid JSON, duplicate @type per page, canonical URLs): 0 issues.
- FAQPage appears on tour and about pages from `getTourFaqs`; it must match the visible FAQ (same data source). Not independently validated with Google's Rich Results Test.
- `llms.txt` is present and every tour slug in it exists. AI-crawler policy is unchanged (changing it needs approval).
- Recommendations: validate with the Rich Results Test and the Schema.org validator on a preview; keep FAQ schema only where a visible FAQ exists; add a verified author to blog posts only if the owner supplies one.

## Validation run (offline validator, scripts/check-schema.mjs, now part of `npm run check:build-output`)
Scope: all 142 pages, 690 JSON-LD blocks. Types: TravelAgency 142, WebSite 142, FAQPage 140, BreadcrumbList 134, TouristTrip 68, BlogPosting 46, TouristDestination 14, AboutPage 2, ContactPage 2.
Checks: valid JSON, @context, required properties per type (TravelAgency name/url/address/telephone; BlogPosting headline/datePublished/author/image/mainEntityOfPage; Breadcrumb positions and canonical-host URLs; TouristTrip name/description), every FAQ question visible on the page and answer text found on the page, no aggregateRating/review/offers/price, no duplicate blocks per page.
Result: 0 errors, 0 warnings. The validator was shown to fail on an injected aggregateRating and on a FAQ question missing from the page.
NOT run: Google Rich Results Test and validator.schema.org (web tools, not scriptable from here). Run both on the preview or live URL for one tour, one blog post, one destination and the home page before relying on rich results. Passing validation does not guarantee rich results in Google.
