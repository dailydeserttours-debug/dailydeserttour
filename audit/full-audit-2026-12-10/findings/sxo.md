# SXO (Search Experience) findings, 2026-12-10

Category: Search Experience. The score below is the **SXO Gap Score**, which is separate from the SEO Health Score.

## Method and limitations (read first)
- SERPs came from the WebSearch tool on 2026-12-10 (US, not a logged-in Google session). The tool returns organic links and a summary. It does **not** show ads, PAA boxes, AI Overviews, local packs or rich-result stars, so no SERP-feature claims are made. Results are live and change over time.
- The claude-seo renderer was not installed. Live pages were fetched as raw HTML with curl, which is fine because the site is static Next.js SSR. No screenshots were taken, so above-the-fold claims come from DOM order, not visuals.
- One competitor page (TourRadar t/179084) was inspected in detail. All other competitors were judged from their SERP titles and snippets.
- No Search Console query data was used. Earlier notes say about 19 pages are indexed, with about 2.4k impressions and 1 click per week, so actual ranking positions for these queries were not measured.

## Queries and SERP consensus
| Query | Dominant result type in results | Consensus | Our matching page | Alignment |
|---|---|---|---|---|
| merzouga desert tour from marrakech 3 days | OTA product pages (Civitatis, Headout, Klook, Travelocity, GetYourGuide) | ~95% marketplace tour product with price | /trip/3-days-desert-tour-from-marrakech-to-merzouga | Type aligned, components missing |
| fes to marrakech desert tour 4 days | OTA product pages (TourRadar x9, AAA, Headout, Civitatis, Klook) | ~100% priced tour product | /trip/4-days-tour-from-fes-to-marrakech | Type aligned, components missing |
| private morocco desert tour | Mix of OTA products and category/operator listings (Civitatis, TourRadar operator lists, On The Go, GoWithGuide, ToursByLocals) | ~60% product, ~40% category | / and /trip | Category type is aligned |
| merzouga desert tours | Category hubs (Headout category, Tripmasters) plus Expedia/Travelocity/Trip.com products, plus one guide (On The Go "Best places: Merzouga") | ~55% category, ~35% product | **None** (no Merzouga landing page) | **HIGH mismatch: no page** |
| tour deserto marocco privato 3 giorni marrakech merzouga (IT) | Italian OTA pages (Civitatis /it/, Headout /it/, Klook /it/, CheckYeti /it/) | ~90% priced product | /it/trip/3-days-desert-tour-from-marrakech-to-merzouga | Type aligned, components missing |

Signals seen in every result set: a visible price ("from US$112" shared up to "$1,306 pp" private), a review score and count, free cancellation or a deposit ("pay 10% today"), camp type (standard or luxury, shared or private bathroom), pickup time, and an explicit private-vs-shared label. No direct operator site showed up in these result sets, so this space is OTA-dominated.

## Page-type mismatch verdict
- **Tour pages: MEDIUM.** They are the right page type (a single-tour product page), but they lack the components Google rewards for this intent on every ranking result: price anchor, rating, availability, cancellation terms, camp tier.
- **"merzouga desert tours": HIGH.** `destinations` is derived from `departureCities` only, so the site's main desert destination (Merzouga/Erg Chebbi) has no landing page. The 3-day tour or the blog post "Sahara Desert Camp: ... Merzouga" can only partly stand in for one.
- Home and /trip vs "private morocco desert tour": **ALIGNED** (category/hub pages with 38 tours and filters).

## SXO Gap Score: 47/100 (3-day Marrakech to Merzouga tour, representative of tour pages)
| Dimension | Score | Evidence |
|---|---|---|
| Page type | 11/15 | Tour product page with TouristTrip, itinerary and FAQ, but no booking module |
| Content depth | 7/15 | 830 words. **"What's Included" lists only 3 meal lines**: no vehicle/driver, hotel night, camel trek or camp, though the itinerary mentions all of them. The FAQ answer then says "plus everything else listed in the full inclusions below", which is not true for this tour. No pickup time, camp type, or bathroom/tent details |
| UX signals | 6/15 | Inquiry form + WhatsApp/phone at the bottom. No price, no "from" anchor, no date or traveler selection, no cancellation/deposit terms, no response-time promise next to the CTA |
| Schema | 9/15 | Valid TouristTrip, Breadcrumb, FAQ, ItemList. Offer/aggregateRating are rightly absent because no prices or on-site reviews exist (audit 07 rule: do not invent) |
| Media | 5/15 | Single hero plus card thumbnails, no per-day gallery, no route map, no video (OTA competitor has ~21 photos + a map) |
| Authority | 4/15 | Zero reviews or rating counts on tour pages. Home only shows "Read reviews on Facebook/Tripadvisor/Google" links with no numbers |
| Freshness | 5/10 | No visible dates, season or availability. Blog uses 2027 placeholders |

## User stories (each tied to a SERP signal)
1. **Consideration:** "As a couple comparing a $112 shared tour with a $700+ private one, I want to see a 'from' price per person for 2 so I can decide if private is worth it." Signal: every result shows a price, ranging from $112 shared to $1,306 private.
2. **Consideration:** "As a first-timer I want to know which camp I sleep in (standard or luxury, private bathroom or not) so I'm not surprised." Signal: snippets for Klook "with Luxury Camp", Headout "Hotel Stay, Berber Camp", and the TourRadar FAQ on bathrooms and cold nights.
3. **Decision:** "As a cautious booker I want cancellation and deposit terms before I send my details." Signal: Civitatis "free cancellation up to 3 days", TourRadar "Pay only 10% today".
4. **Decision:** "As someone who has never heard of this agency I want to see review scores from real guests." Signal: ratings and counts on every OTA result (4.6/31, 4.9/12, 10/10).
5. **Awareness:** "As a planner I want to know why Merzouga, how many days, and which route." Signal: "merzouga desert tours" returns category hubs and a guide page, not single products.

## Personas (Relevance / Clarity / Trust / Action, 25 each), weakest first
| Persona | R | C | T | A | Total | Top fix |
|---|---|---|---|---|---|---|
| Price-comparer arriving from OTAs | 18 | 8 | 8 | 6 | 40 | Show "From €X pp (2 travelers, private)" or an explicit "Price on request, reply within X h, typical range €X to €Y" |
| Italian traveler (IT SERP) | 18 | 11 | 7 | 8 | 44 | Same price/terms block in IT. Show Italian-speaking guide availability if true (Klook IT markets "guida in italiano") |
| Merzouga-first researcher | 10 | 12 | 9 | 10 | 41 | Build a /destinations/merzouga (or /merzouga-desert-tours) hub |
| Family with kids | 17 | 13 | 9 | 11 | 50 | Child pricing/age policy, camp comfort, drive hours per day |
| Comfort/luxury seeker | 15 | 9 | 10 | 11 | 45 | Camp tier options (standard vs luxury with en-suite) and an upgrade note |
| Private-tour couple (core) | 22 | 13 | 10 | 13 | 58 | Full inclusions, reviews, pickup time, response-time promise |

## Ranked fixes
1. **CRITICAL: fix the inclusion list on the featured 3-day Marrakech to Merzouga tour** (`src/data/tours.ts` ~line 1153, plus `tours.it.ts`). Add private vehicle + driver-guide, hotel pickup/drop-off in Marrakech, hotel night in Dades, camel trek, desert camp night. The owner must confirm these. Then audit the other tours whose lists omit transport or camp (e.g. 3-days-desert-tour-from-fes-to-marrakech, 3-days-private-desert-tour-from-marrakech-to-fes, 8-days-tour-from-marrakech, 5-days-morocco-tour-from-marrakech-to-fes, 7/8-day Casablanca/Fes). Also stop the generic FAQ from claiming "plus everything else listed below" (`getTourFaqs`, ~line 1611) when the list has 3 items or fewer.
2. **CRITICAL (owner decision): add a price signal.** Option A: "From €X per person, based on 2 travelers, private" in the tour header and TripExplorer cards. Option B, if the owner refuses public prices: a visible "Price on request: we reply with a fixed quote within 12 h, no deposit to receive a quote" block. Only Option A enables Offer schema later. Do not invent numbers.
3. **HIGH: bring reviews onto the page.** Show the owner-verified Tripadvisor/Google rating and count (e.g. "4.9 on Google, N reviews") as a badge beside the tour CTA, plus 2-3 attributable quotes. No aggregateRating markup for third-party reviews.
4. **HIGH: create a Merzouga/Erg Chebbi landing page** (EN+IT). Cover Merzouga tours from every city (filter tours whose itinerary hits Merzouga), how to get there and drive times, a camp types comparison table, best season, and links to the camp, camel-trekking and Erg Chebbi vs Chigaga posts. It needs a `destinationContent`-like entry that is not tied to `departureCity`, or a new route, plus sitemap and hreflang.
5. **HIGH: a "Booking terms" strip near the CTA on every tour.** Deposit, cancellation, payment method, response time. Needs the owner's facts and ties in with the open /terms placeholder.
6. **MEDIUM: practical "Know before you go" facts per tour.** Pickup time, drive hours per day, camp type and bathroom, what to pack (link the packing post), child policy. This also feeds FAQ schema with real, distinctive Q&As instead of the 5 templated ones.
7. **MEDIUM: comparison table** on /trip, the destination pages and the new Merzouga page. Columns: Route, Days, Nights in desert, Ends in, Best for. Add a "Private vs shared tours" explainer, since the SERP mixes $112 shared tours with private ones.
8. **MEDIUM: media.** A per-day photo (the untracked `public/images/IMG_*.jpeg` set may be usable) plus a static route map image per tour.
9. **LOW: destination meta descriptions are cut mid-word** (`description.slice(0,160)` in `src/app/(main)/destinations/[slug]/page.tsx` line 26; live Marrakech description ends "...just north of the Hig"). Trim at a word boundary or write descriptions by hand.
10. **LOW: CTA copy.** The tour form button says "Send Inquiry". Prefer "Get my free quote (reply within X h)" and repeat a short CTA under the itinerary, not only at the bottom.

## Cross-skill
E-E-A-T and reviews: `/seo content`. Offer schema once prices exist: `/seo schema`. GBP and review count: `/seo local`. Per-page depth: `/seo page`.

## Structured findings (audit-data.json, category "Search Experience")
```json
[
 {"id":"sxo-01","severity":"critical","title":"Featured 3-day Marrakech-Merzouga tour lists only meals as inclusions; FAQ falsely references more","pages":["/trip/3-days-desert-tour-from-marrakech-to-merzouga","/it/trip/3-days-desert-tour-from-marrakech-to-merzouga"]},
 {"id":"sxo-02","severity":"critical","title":"No price or price-on-request signal anywhere while 100% of ranking results show prices","pages":["/trip/*","/trip","/"]},
 {"id":"sxo-03","severity":"high","title":"No on-page reviews/rating counts on tour pages","pages":["/trip/*"]},
 {"id":"sxo-04","severity":"high","title":"No Merzouga landing page for 'merzouga desert tours' (destinations derive from departure cities only)","pages":[]},
 {"id":"sxo-05","severity":"high","title":"No cancellation/deposit/response-time terms near CTA","pages":["/trip/*"]},
 {"id":"sxo-06","severity":"medium","title":"Missing practical facts: pickup time, camp type, drive hours, child policy","pages":["/trip/*"]},
 {"id":"sxo-07","severity":"medium","title":"No comparison table or private-vs-shared explainer","pages":["/trip","/destinations/*"]},
 {"id":"sxo-08","severity":"medium","title":"Single hero image, no per-day photos or route map","pages":["/trip/*"]},
 {"id":"sxo-09","severity":"low","title":"Destination meta descriptions truncated mid-word by slice(0,160)","pages":["/destinations/*"]},
 {"id":"sxo-10","severity":"low","title":"Generic 'Send Inquiry' CTA only at page bottom","pages":["/trip/*"]}
]
```
SXO Gap Score: 47/100.
