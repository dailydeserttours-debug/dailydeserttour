# Schema / Structured Data Findings (2026-12-10)

Score: 68/100. All JSON-LD parses, uses https://schema.org, has absolute URLs and ISO dates, and has no placeholders.

## Detected (from built HTML in .next/server/app)
- Every page (root layout, src/app/layout.tsx): TravelAgency (@id /#organization) and WebSite (@id /#website). Both are emitted on /it/* too.
- Home and /it: also FAQPage.
- Tour: TouristTrip (inLanguage, itinerary ItemList, provider @id), BreadcrumbList and FAQPage.
- Blog: BlogPosting, BreadcrumbList and FAQPage.
- Destination: TouristDestination (includesAttraction with TouristTrip), BreadcrumbList and FAQPage.
- /about: AboutPage and FAQPage. /contact: ContactPage and FAQPage. Both have a BreadcrumbList.
- /it pages mirror the English ones. Their BreadcrumbList URLs use /it and inLanguage is "it".

## Findings by severity

### High
1. **The TouristTrip is thin.** The block is in src/app/(main)/trip/[slug]/page.tsx and the /it copy. It has no `offers`, no price and no duration. It has no `subjectOf` or `isPartOf` link back to the WebPage. `touristType: "Private"` is a free-text value. Trip is not a Google rich-result type, so the benefit is semantic only. If prices exist on the page, add an `Offer` with price, priceCurrency and availability that matches the visible text. If there is no public price, leave offers out. Do not invent them. Also add `@id` (url#trip) and `tripOrigin`/`departureCity` via `itinerary` Place items.
2. **The Organization block is English-only on /it.** The description and inLanguage are not localized, and the same block is reused. That is acceptable for entity identity. Optionally add `availableLanguage: ["en","it"]`, `knowsLanguage`, and a `contactPoint` (see example below).
3. **Organization/LocalBusiness fit.**
   - TravelAgency is a LocalBusiness subtype, so it is the right choice.
   - There is no `geo`, no `hasMap`, no `priceRange`, and no `contactPoint`.
   - `telephone` is "+212 666-151703". Prefer E.164 "+212666151703".
   - `logo` is a bare URL string. That is valid, but make sure /images/logo.png is at least 112x112 and crawlable.
   - The blocks lack `foundingDate`, `founder` and `numberOfEmployees`, which the About page's story could support (optional).
4. **The tripadvisor sameAs URL is a "Casablanca" Attraction_Review page.** The business is in Fès. Confirm it is the right listing. The Facebook share URL carries `?mibextid=` tracking, so use the canonical page URL. Missing sameAs candidates are WhatsApp (not needed), Google Business Profile and YouTube. The Google short link is correctly excluded.

### Medium
5. **FAQPage is on every page, including home, about, contact, tours, blogs and destinations.** Google retired FAQ rich results for all sites on 2026-05-07, so this has no SERP value. It is Info priority, not an error. Many of the questions are templated or generic: "How many tours depart from X?" and "What are your office hours?". The AI/GEO benefit is unconfirmed. Optional cleanup is to keep FAQPage only where the answers are visible on the page, and to drop the boilerplate ones. Check that the visible FAQ text matches the JSON-LD (src/components/FaqSection.tsx). The tour FAQ answer for "What's included" concatenates list items into a run-on sentence, and the Italian one has "Tour Tour del Deserto" ("Quanto dura il tour Tour del Deserto di 10 Giorni...") duplicated wording.
6. **BlogPosting.**
   - `author` is the Organization. This is acceptable, but a named Person author with `url` and `sameAs` helps E-E-A-T.
   - `image` is a generic hero-2.jpg shared across posts. Use per-post images. An array of sizes is preferred.
   - `datePublished` and `dateModified` are date-only. That is valid ISO 8601, but add a time and offset (e.g. 2024-02-14T09:00:00+01:00).
   - `mainEntityOfPage` is a bare URL string. Prefer `{"@type":"WebPage","@id":url}`.
   - `inLanguage` is missing on EN blogs (present on /it).
   - Add `wordCount`/`articleSection` (optional).
7. **There is no WebPage/@id graph per page.** The page blocks (TouristTrip, BlogPosting, Destination) are separate objects with no @id. They are not tied together with `isPartOf` pointing to #website, `about` or `breadcrumb`. Consolidating into one `@graph` per page would improve entity linking. This is a nice-to-have.
8. **The WebSite block has no `inLanguage`, no `potentialAction` and no `alternateName`.** A SearchAction is only useful if the site has a search results URL. It does not (TripExplorer is client-side), so skip it.
9. **TouristDestination.**
   - `includesAttraction` entries are TouristTrips with only name and url. Those are weak. Add a `geo` (GeoCoordinates) for the city and `containedInPlace` Morocco.
   - The destination image reuses a tour hero. That is fine.

### Low / Info
10. **BreadcrumbList** is correct: positions run from 1, items are absolute, the last item has a name and URL, and the /it versions use /it URLs. Home in /it points to /it (good).
11. **Duplicate or conflicting blocks:** none. Each type occurs once per page. Organization appears once, in the layout. The about and contact pages reference it by `{"@id": "/#organization"}`, which is correct.
12. **`<html lang="en">` is in the static /it HTML.** It is only corrected client-side by an inline script. This is not schema, but it conflicts with `inLanguage: "it"`. Crawlers that read the raw HTML see lang="en" (flag to the technical SEO audit).
13. **Reviews/AggregateRating.** None are present, and none should be added unless real, verifiable review data is shown on-page (for example, genuine TripAdvisor reviews with permission). Do not self-serve review markup for the Organization; Google ignores it for self-serving cases.
14. **Missing opportunities.**
    - Person schema for the family guides or founder (About page).
    - ImageObject for the logo.
    - VideoObject only if real videos are embedded. Note the untracked IMG_5227.mov in public/images, which is not a candidate unless it is published on a page.
    - A Trip `offers` block is blocked by missing public pricing.
    - CollectionPage/ItemList for /trip and /blog (optional).
    - HowTo and SpecialAnnouncement must not be added (deprecated).

## Corrected examples

Organization additions (src/lib/schema.ts, organizationSchema):
```json
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": "https://www.dailydeserttours.com/#organization",
  "name": "Daily Desert Tours",
  "url": "https://www.dailydeserttours.com",
  "logo": {"@type": "ImageObject", "url": "https://www.dailydeserttours.com/images/logo.png"},
  "telephone": "+212666151703",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "telephone": "+212666151703",
    "email": "info@dailydeserttours.com",
    "availableLanguage": ["English", "Italian"]
  },
  "geo": {"@type": "GeoCoordinates", "latitude": 0.0, "longitude": 0.0}
}
```
Replace the placeholder geo values with the real coordinates of the Fès office before use. If the office is not open to walk-in visitors, consider omitting `address`/`openingHoursSpecification` or keep them and note that they are by appointment.

BlogPosting:
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://www.dailydeserttours.com/blog/best-time-to-visit-morocco#article",
  "headline": "Best Time to Visit Morocco: A Season-by-Season Guide",
  "inLanguage": "en",
  "datePublished": "2024-02-14T09:00:00+01:00",
  "dateModified": "2026-09-24T09:00:00+01:00",
  "image": ["https://www.dailydeserttours.com/images/blog/best-time-to-visit-morocco.jpg"],
  "author": {"@type": "Person", "name": "Author Name", "url": "https://www.dailydeserttours.com/about"},
  "publisher": {"@id": "https://www.dailydeserttours.com/#organization"},
  "mainEntityOfPage": {"@type": "WebPage", "@id": "https://www.dailydeserttours.com/blog/best-time-to-visit-morocco"},
  "isPartOf": {"@id": "https://www.dailydeserttours.com/#website"}
}
```
Use a real author name and a real per-post image. Both are placeholders here.

TouristTrip (offers only if a price is published on the page):
```json
{
  "@type": "TouristTrip",
  "@id": "https://www.dailydeserttours.com/trip/10-day-desert-tour-from-agadir#trip",
  "isPartOf": {"@id": "https://www.dailydeserttours.com/#website"},
  "provider": {"@id": "https://www.dailydeserttours.com/#organization"}
}
```

## Files
- src/lib/schema.ts
- src/app/layout.tsx (Organization and WebSite)
- src/app/(main)/trip/[slug]/page.tsx and src/app/it/trip/[slug]/page.tsx
- src/app/(main)/blog/[slug]/page.tsx and src/app/it/blog/[slug]/page.tsx
- src/app/(main)/destinations/[slug]/page.tsx
- src/components/FaqSection.tsx
- src/data/site.ts (phone, socialLinks)
