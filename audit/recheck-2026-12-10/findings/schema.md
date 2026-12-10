# Schema re-audit (2026-12-10, post-fix)

Score: 74/100 (baseline 68). Source: built HTML in .next/server/app, 12 pages (EN + /it: home, about, contact, blog, destination, tour). scripts/check-jsonld.mjs reports 162 pages, 0 problems.

## Verified improvements
- telephone is E.164 (+212666151703).
- logo is an ImageObject (url only; 1600x206 PNG).
- sameAs has no tracking params (Facebook share URL is clean).
- TouristTrip has @id (url#trip) on EN and /it.
- BlogPosting has inLanguage (en / it) and mainEntityOfPage as a WebPage object with the locale-correct @id.
- All blocks: https://schema.org, absolute URLs, ISO dates, no placeholders, no duplicate @id graph nodes with conflicting data.

## Regressions
None found.

## Remaining issues
High
- None blocking. TouristTrip has no offers/duration (accepted; no public prices). Trip is not a Google rich-result type, so there is no SERP effect.
Medium
- Tripadvisor sameAs is a Casablanca-filed listing (business is in Fes). It may mis-associate the entity.
- Organization has no geo, hasMap or contactPoint. The block is English-only on /it (acceptable for entity identity).
- FAQPage on every page (158 of 162). No Google rich result since 2026-05-07 (Info only). Many questions are templated.
Low
- logo ImageObject has no width/height. The image is 1600x206 (very wide), so Google may crop or reject it as a logo. A square or near-square logo is safer.
- Organization image is a hero JPG, not a storefront photo.
- BlogPosting: author is the Organization, with no Person author; image is a single URL; no wordCount. Valid but weaker E-E-A-T signal.
- TouristTrip itinerary uses ListItem with name/description, not Place. touristType "Private" is free text. Destination includesAttraction TouristTrip items have no @id, so they could reference the trip #trip nodes.
- EN /about and /contact page blocks lack inLanguage, while the /it ones have it (minor inconsistency).
- No WebPage/isPartOf link from TouristTrip or BlogPosting to the WebSite.
