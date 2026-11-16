# GEO / AEO and structured data (source inspection; external validators NOT run)

Built HTML carries about 5 JSON-LD blocks on most pages. Types in use: TravelAgency (with PostalAddress and OpeningHoursSpecification), WebSite, BreadcrumbList, FAQPage, AboutPage, TouristTrip (tours), TouristDestination (cities), BlogPosting.

- No Offer/price, aggregateRating or review markup anywhere (the tour data has no prices): consistent with the rule not to invent.
- Organization `sameAs` excludes the generic Google share link. There is a single business entity, from one source (`contactInfo`).
- `check-jsonld.mjs` (valid JSON, duplicate @type per page, canonical URLs): 0 issues.
- FAQPage appears on tour and about pages from `getTourFaqs`; it must match the visible FAQ (same data source). Not independently validated with Google's Rich Results Test.
- `llms.txt` is present and every tour slug in it exists. AI-crawler policy is unchanged (changing it needs approval).
- Recommendations: validate with the Rich Results Test and the Schema.org validator on a preview; keep FAQ schema only where a visible FAQ exists; add a verified author to blog posts only if the owner supplies one.
