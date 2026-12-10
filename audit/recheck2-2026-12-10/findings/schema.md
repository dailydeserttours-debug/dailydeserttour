# Schema third pass (2026-12-10, commit dab2909)

Score: 74/100 (unchanged vs second pass). check-jsonld.mjs: 162 pages, 0 problems (TravelAgency 161, WebSite 161, BreadcrumbList 152, FAQPage 158, BlogPosting 56, TouristTrip 76, TouristDestination 14, AboutPage 2, ContactPage 2).
Spot-checked IT tour page: valid, https://schema.org, absolute URLs, TouristTrip @id/inLanguage present, Italian text.

## Changes since pass 2
- Italian city names in IT schema text: applied, no structural effect.
- FAQ "included" answer wording: no structural effect.

## Remaining
Medium: Tripadvisor sameAs is a Casablanca listing; no geo/hasMap/contactPoint; FAQPage on 158 pages (no Google rich result, Info).
Low: 1600x206 logo; Organization image is hero JPG; BlogPosting author is Organization only; TouristTrip has no offers/duration; itinerary uses ListItem not Place; destination includesAttraction lacks @id refs; EN about/contact lack inLanguage; no isPartOf link to WebSite.
Minor: IT FAQ question template reads "il tour Tour del Deserto di..." (redundant "tour", title already begins with "Tour").
