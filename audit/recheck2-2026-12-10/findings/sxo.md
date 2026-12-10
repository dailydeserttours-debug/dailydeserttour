# SXO re-check 2 (Search Experience), 2026-12-10

Category: Search Experience. The score is the **SXO Gap Score**, which is separate from the SEO Health Score.
Earlier passes: `audit/full-audit-2026-12-10/findings/sxo.md` (47/100) and `audit/recheck-2026-12-10/findings/sxo.md` (47/100). This pass uses the same page (`/trip/3-days-desert-tour-from-marrakech-to-merzouga`, EN and IT), the same five queries and the same rubric.

## Method and limitations
- **Renderer not used.** `claude-seo run render_page.py --mode auto` exited with "Claude SEO runtime is not ready. Run `/seo setup`". I fetched the live pages as raw SSR HTML with curl instead, using cache-busting query strings, as the earlier passes did. The site is statically generated Next.js, so the HTML matches the DOM users see. No screenshots were taken, so above-the-fold claims come from DOM order.
- **Word count method differs.** This pass counts only text inside `<main>`: EN 712 words, IT 787. Earlier passes reported 826 and 920, which included surrounding chrome. No content was removed. Only the counting method changed.
- **SERPs.** I spot-checked two of the five queries with WebSearch (US, logged out): "merzouga desert tour from marrakech 3 days" and "merzouga desert tours". The tool shows no ads, PAA boxes, AI Overviews or rating stars. The other three queries reuse the findings from re-check 1, since nothing on the site changes their alignment.
- **No Search Console data**, so ranking and CTR effects are not measured. The changes are too recent for that anyway.
- The repo was read-only for this pass. Latest commit: dab2909.

## What changed since re-check 1 (verified live)
| Item | Re-check 1 | Now (live) | SXO effect |
|---|---|---|---|
| FAQ "What's included in this tour?" (EN) | "...plus everything else listed in the full inclusions below" (false: the list has only 3 meal lines) | "Dinner and breakfast on Day 1; Meals and traditional music experience on Day 2; Breakfast on Day 3. The full list is in the inclusions below; ask us if you need anything confirmed." | **False claim removed.** The FAQ now matches the inclusions block |
| FAQ (IT) | "...più tutto il resto..." equivalent | "...L'elenco completo è nelle inclusioni qui sotto; scrivici se hai bisogno di una conferma." | Same fix, mirrored in IT |
| "What's Included" block | 3 meal lines | **Unchanged: 3 meal lines.** No transport, driver, nights, camel trek or camp, even though the itinerary describes a camelback return and "an overnight in a desert tent" | The content gap remains (owner decision) |
| Overview | One sentence | One sentence (unchanged) | None |
| Price, reviews, terms | Absent | Absent: 0 hits each for "review", "rating", "price", "€", "$", "cancel" and "deposit" (EN and IT) | None |
| `/destinations/merzouga` | 404 | 404 | None |
| Schema | TravelAgency, WebSite, TouristTrip, BreadcrumbList, FAQPage | Same 5 blocks, all parse | None |
| Media | Hero plus 6 related cards plus logo | Same. Hero and card images use `alt=""`, which is fine for decorative images | None |

## SERP spot-check: consensus unchanged
| Query | Dominant type now | Matching page | Alignment |
|---|---|---|---|
| merzouga desert tour from marrakech 3 days | OTA products: Civitatis (6 aid variants), Headout x2, Klook x2, Travelocity, GetYourGuide. Prices about US$112 shared to $173 private, and $264 with a luxury camp (Klook) | /trip/3-days-desert-tour-from-marrakech-to-merzouga | Same page type, components missing: **MEDIUM** |
| fes to marrakech desert tour 4 days | (re-check 1) TourRadar and Civitatis products with prices and review counts | /trip/4-days-tour-from-fes-to-marrakech | **MEDIUM** |
| private morocco desert tour | (re-check 1) Civitatis, TourRadar, On The Go, ToursByLocals listings | / and /trip | **ALIGNED** |
| merzouga desert tours | Headout category hub, Civitatis, Expedia, Travelocity, Trip.com, Tripmasters and freetour products, an On The Go "Best places: Merzouga" guide, WeTravel, TourRadar | **None** | **HIGH** (no page) |
| tour deserto marocco privato 3 giorni marrakech merzouga | (re-check 1) Klook, Civitatis, Headout and CheckYeti /it/ products with prices | /it/trip/3-days-... | **MEDIUM** |

New signals in today's snippets, which support existing findings rather than adding new ones:
- Headout surfaces a review tip that "basic tents have no showers". This supports the camp-type and bathroom gap (sxo-06).
- Headout notes overnights split between a hotel in Tinghir and the camp. This supports stating the night arrangement in the inclusions (sxo-01).
- GetYourGuide shows a return to Marrakech "around 8 PM". This supports adding timing logistics (sxo-06).
- On The Go cites October to April as the best season. This bears on Freshness and seasonality.

## Page-type mismatch verdict (unchanged)
- **Tour pages: MEDIUM.** They are the correct product-page type but lack the price, reviews, terms and camp-tier components that every ranking result shows.
- **"merzouga desert tours": HIGH.** There is still no Merzouga or Erg Chebbi hub (`/destinations/merzouga` returns 404).
- **Home and /trip for "private morocco desert tour": ALIGNED.**

## SXO Gap Score: 47/100 (unchanged; earlier passes 47 and 47)
| Dimension | Re-check 1 | Now | Evidence (live page) |
|---|---|---|---|
| Page type | 11/15 | 11/15 | Single-tour product page with TouristTrip, itinerary and FAQ. No booking or price module |
| Content depth | 7/15 | 7/15 | The FAQ is now accurate, but no substantive content was added: the Overview is still one sentence, the inclusions are still 3 meal lines, and there is still no pickup time, camp tier, bathroom, drive hours or child policy. Removing a false sentence fixes accuracy but does not add depth. It counts toward the persona Trust scores, not here |
| UX signals | 6/15 | 6/15 | No price or price-on-request signal, no cancellation or deposit terms, no response-time promise. The "Send Inquiry" form sits after the FAQ, near the bottom of the page. Phone, WhatsApp and email are offered as alternatives |
| Schema | 9/15 | 9/15 | 5 valid blocks. Offer and aggregateRating are correctly absent, since there is no visible price or reviews to back them |
| Media | 5/15 | 5/15 | 1 hero image plus 6 related-tour thumbnails. No per-day photos, route map or video |
| Authority | 4/15 | 4/15 | 0 reviews, ratings or counts on the page |
| Freshness | 5/10 | 5/10 | No season, availability or updated date. The only dates belong to blog cards |

Total: 11 + 7 + 6 + 9 + 5 + 4 + 5 = **47**. No dimension crossed a scoring threshold. The FAQ fix is real but small, and it is reflected in the persona Trust scores below rather than added to the gap score.

## User stories (re-validated)
1. **Consideration, price:** "I see US$112 to $264 on OTAs, so I want a 'from' price or a quote promise." Signal: every product result shows a price. **Unmet.**
2. **Consideration, camp:** "I want to know if the camp is basic or luxury, and whether it has a shower." Signals: Klook "with Luxury Camp", and the Headout tip "basic tents have no showers". **Unmet.**
3. **Decision, terms:** "I want cancellation and deposit terms before sending my details." Signal: Civitatis free-cancellation messaging. **Unmet.**
4. **Decision, trust:** "I want guest review scores." Signal: OTA ratings and review counts (re-check 1). **Unmet.**
5. **Decision, what I pay for:** "I want to know exactly what is included: transport, nights, camel trek, camp." Signals: Headout "Hotel Stay, Berber Camp" and the hotel-plus-camp overnight split. **Partly improved:** the FAQ no longer over-promises. The inclusions list itself is still meals-only.
6. **Awareness:** "I want a Merzouga overview: why go, how many days, which route, which season." Signals: the On The Go guide in "merzouga desert tours", and its October to April season note. **Unmet.**
7. **Logistics:** "I want the pickup and return times." Signals: GetYourGuide "around 8 PM" return and CheckYeti 07:00 pickup (re-check 1). The page still says only "we'll confirm the exact meeting time". **Unmet.**

## Personas (Relevance / Clarity / Trust / Action, 25 points each), weakest first
| Persona | R | C | T | A | Total | Change | Top fix |
|---|---|---|---|---|---|---|---|
| Price-comparer coming from OTAs | 18 | 8 | 8 | 6 | 40 | 0 | Add "From €X pp" or "Price on request: fixed quote within X h, no deposit to ask" |
| Merzouga-first researcher | 10 | 12 | 9 | 10 | 41 | 0 | Build a Merzouga hub (owner decision) |
| Italian traveler | 18 | 11 | 8 | 8 | 45 | +1 T | IT FAQ no longer over-promises. Still add price and terms, and say whether an Italian-speaking guide is available (0 mentions today) |
| Comfort or luxury seeker | 15 | 9 | 10 | 11 | 45 | 0 | Name the camp tier and bathroom or shower type, and add an upgrade note |
| Family with kids | 17 | 13 | 9 | 11 | 50 | 0 | Child policy, drive hours per day, camp comfort |
| Private-tour couple (core) | 22 | 13 | 11 | 13 | 59 | +1 T | The FAQ and the inclusions now agree. Next: full inclusions, reviews, pickup and return times, response-time promise |

## Remaining issues by severity
**CRITICAL**
- sxo-02: No price or price-on-request signal, while every ranking product result shows a price. Owner decision. A "price on request plus reply time" line is still available without publishing numbers.

**HIGH**
- sxo-01 (**downgraded from CRITICAL; the FAQ part is resolved**): The FAQ no longer falsely claims more inclusions. However, "What's Included" on the featured 3-day tour (EN and IT) is still only 3 meal lines, while the itinerary describes a camel trek and a desert-tent night, and competitors list hotel, camp and transport. Owner decision on the list content.
- sxo-03: No on-page reviews or rating counts (owner decision).
- sxo-04: No Merzouga landing page for "merzouga desert tours". `/destinations/merzouga` returns 404 (owner decision).
- sxo-05: No cancellation, deposit or response-time terms near the CTA (owner decision, tied to the /terms placeholder).

**MEDIUM**
- sxo-06: Practical facts are missing: pickup and return times, camp type and shower or bathroom, drive hours, child policy. The Overview is still one sentence. Today's SERP adds supporting signals: "no showers" in basic tents, and the "around 8 PM" return.
- sxo-07: No comparison table and no private-versus-shared explainer.
- sxo-08: Single hero image, with no per-day photos or route map. The untracked `public/images/IMG_*.jpeg` files are still unused.

**LOW**
- sxo-10: The generic "Send Inquiry" CTA appears only near the bottom of the page.
- sxo-09: RESOLVED in re-check 1, still resolved.

## Cross-skill
- Reviews and E-E-A-T: `/seo content`.
- Offer and aggregateRating schema, once a price and reviews exist: `/seo schema`.
- GBP and review counts: `/seo local`.
- Depth on this tour: `/seo page`.
- PDF report: `/seo google report`.

## Structured findings (audit-data.json, category "Search Experience")
```json
[
 {"id":"sxo-01","severity":"high","status":"partially resolved","title":"FAQ no longer falsely claims more inclusions (fixed); 'What's Included' on featured 3-day Marrakech-Merzouga tour still lists only 3 meal lines (owner decision)","pages":["/trip/3-days-desert-tour-from-marrakech-to-merzouga","/it/trip/3-days-desert-tour-from-marrakech-to-merzouga"]},
 {"id":"sxo-02","severity":"critical","status":"open (owner decision)","title":"No price or price-on-request signal while every ranking product result shows prices","pages":["/trip/*","/trip","/"]},
 {"id":"sxo-03","severity":"high","status":"open (owner decision)","title":"No on-page reviews/rating counts on tour pages","pages":["/trip/*"]},
 {"id":"sxo-04","severity":"high","status":"open (owner decision)","title":"No Merzouga landing page for 'merzouga desert tours' (/destinations/merzouga 404)","pages":[]},
 {"id":"sxo-05","severity":"high","status":"open (owner decision)","title":"No cancellation/deposit/response-time terms near CTA","pages":["/trip/*"]},
 {"id":"sxo-06","severity":"medium","status":"open","title":"Missing practical facts (pickup/return time, camp type and shower, drive hours, child policy); featured tour Overview still one sentence","pages":["/trip/*"]},
 {"id":"sxo-07","severity":"medium","status":"open","title":"No comparison table or private-vs-shared explainer","pages":["/trip","/destinations/*"]},
 {"id":"sxo-08","severity":"medium","status":"open","title":"Single hero image, no per-day photos or route map","pages":["/trip/*"]},
 {"id":"sxo-09","severity":"low","status":"resolved","title":"Destination meta descriptions trimmed at word boundary","pages":["/destinations/*"]},
 {"id":"sxo-10","severity":"low","status":"open","title":"Generic 'Send Inquiry' CTA only near page bottom","pages":["/trip/*"]}
]
```
SXO Gap Score: **47/100** (full audit 47, re-check 1 47, change 0).
