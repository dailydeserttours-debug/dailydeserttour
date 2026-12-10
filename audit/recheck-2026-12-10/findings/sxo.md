# SXO re-check (Search Experience), 2026-12-10

Category: Search Experience. The score is the **SXO Gap Score**, which is separate from the SEO Health Score.
Baseline: `audit/full-audit-2026-12-10/findings/sxo.md`, which scored **47/100**. This re-check uses the same page, the same five queries and the same rubric.

## Method and limitations
- Live pages were fetched as raw HTML with curl. The site is static Next.js SSR, so the DOM matches what users get. The claude-seo renderer was not used and no screenshots were taken, so above-the-fold claims come from DOM order.
- SERPs came from the WebSearch tool on 2026-12-10 (US, logged out). The tool returns organic links plus a summary. It does not show ads, PAA boxes, AI Overviews, local packs or rating stars. Competitors were judged from titles and snippets only.
- No Search Console data was used, so ranking positions and CTR changes are not measured. The changes went live today, which is too soon for ranking effects anyway.
- The changes were traced through git history (commits 4e4de3c, 1a8b43d, 94f8248, e7d69be, 2ac31df, d1f025d) and checked against the live HTML.

## What changed since the baseline (on the evaluated page and queries)
| Item | Baseline | Now (live) | SXO effect |
|---|---|---|---|
| Overview paragraphs (4e4de3c) | One-sentence summary | **Unchanged on this tour.** It was not one of the six that got `overview` paragraphs | None on the scored page |
| Title | "3-Day Round-Trip Desert Tour from Marrakech to Merzouga" | Same (55 chars). IT: "Tour Deserto 3 Giorni da Marrakech a Merzouga" | None |
| Internal links (94f8248) | Added in the blog body (12 contextual links to tours, destinations and /trip) | The tour page already had "More tours from Marrakech", "All Marrakech tours & info" and "From the blog" (3 posts, including the Merzouga camp post) before the baseline | Small help for discovery and crawl. No change to the tour page's own score |
| TouristTrip schema (e7d69be) | No @id | `@id` added | Hygiene only. No new rich-result eligibility |
| FAQ "What's included" answer | Items joined with commas | Items joined with semicolons. **It still says "plus everything else listed in the full inclusions below"** (EN and IT) | None. The false claim is still there |
| sxo-09 destination meta descriptions | Cut mid-word ("...just north of the Hig") | Cut at a word boundary with an ellipsis ("...its position just north of the…") | **Resolved** |
| /destinations/merzouga | No page | 404 | Unchanged (owner decision) |

## SERP re-check: consensus unchanged
| Query | Dominant type now | Matching page | Alignment |
|---|---|---|---|
| merzouga desert tour from marrakech 3 days | OTA products (Civitatis x7 aid variants, Headout x2, Klook x2, Travelocity, GetYourGuide). Prices US$38.95 to $264, Civitatis "free cancellation up to 3 days", Klook "Luxury Camp" | /trip/3-days-desert-tour-from-marrakech-to-merzouga | Same page type. Components still missing (MEDIUM) |
| fes to marrakech desert tour 4 days | TourRadar x9, Civitatis x3, Headout, Klook. Prices US$560 to $1,258, review counts shown (4.7/13) | /trip/4-days-tour-from-fes-to-marrakech | Same page type. Components still missing (MEDIUM) |
| private morocco desert tour | Civitatis products plus TourRadar, On The Go, ToursByLocals and GoWithGuide category and operator listings | / and /trip | ALIGNED |
| merzouga desert tours | Headout category hub, Tripmasters, Expedia, Travelocity and Trip.com products, an On The Go "Best places: Merzouga" guide, freetour, WeTravel | **None** | **HIGH: no page** |
| tour deserto marocco privato 3 giorni marrakech merzouga | Klook /it/ (from about €117, 4.7/13), Civitatis /it/, Headout /it/, CheckYeti /it/ (07:00 pickup), TUI, Trip.com, TourRadar ($1,316 pp) | /it/trip/3-days-desert-tour-from-marrakech-to-merzouga | Same page type. Components still missing (MEDIUM) |

Every set of results still shows a price, a rating with a review count, cancellation or deposit terms, the camp tier and a pickup time. Still no direct operator sites appear, so these SERPs remain OTA-dominated.

## Page-type mismatch verdict (unchanged)
- **Tour pages: MEDIUM.** They are the right page type (a single-tour product page), but they lack the components every ranking result has.
- **"merzouga desert tours": HIGH.** There is no Merzouga or Erg Chebbi hub page.
- **Home and /trip against "private morocco desert tour": ALIGNED.**

## SXO Gap Score: 47/100 (unchanged from the 47/100 baseline)
| Dimension | Baseline | Now | Evidence (live page) |
|---|---|---|---|
| Page type | 11/15 | 11/15 | Tour product page with TouristTrip, itinerary and FAQ. No booking module |
| Content depth | 7/15 | 7/15 | 826 words (baseline 830). The Overview is still a single sentence. "What's Included" is still only 3 meal lines, with no vehicle, driver, hotel night, camel trek or camp. Still no pickup time, camp type or bathroom details. IT page: 920 words, same gaps |
| UX signals | 6/15 | 6/15 | No price, "from" anchor or price-on-request promise. No cancellation or deposit terms. No response-time promise. The only CTA is the "Send Inquiry" form at the bottom, plus phone, WhatsApp and email |
| Schema | 9/15 | 9/15 | TravelAgency, WebSite, TouristTrip (now with @id), BreadcrumbList and FAQPage are all valid. Offer and aggregateRating are still correctly absent. Adding @id does not change eligibility |
| Media | 5/15 | 5/15 | 1 tour hero image plus 6 related-card thumbnails and the logo. No per-day photos, route map or video |
| Authority | 4/15 | 4/15 | Zero occurrences of "review", rating or count on the page |
| Freshness | 5/10 | 5/10 | No season, availability or updated date. The only dates are on the blog cards |

No dimension moved. The changes since the baseline affect other pages (six tours, blog bodies, destination meta) or are hygiene-only. The score is not inflated.

## User stories (re-validated against today's SERP signals)
1. **Consideration, price:** "As a couple seeing $38.95 to $264 shared and $1,316 private, I want a 'from' price or a quote promise." Signal: every result shows a price. **Still unmet.**
2. **Consideration, camp:** "I want to know whether the camp is standard or luxury and whether it has a private bathroom." Signal: Klook "with Luxury Camp", Headout "Hotel Stay, Berber Camp", Civitatis "campi tendati con bagni condivisi". **Still unmet.**
3. **Decision, terms:** "I want to see the cancellation and deposit terms before I send my details." Signal: Civitatis "free cancellation up to 3 days". **Still unmet.**
4. **Decision, trust:** "I want review scores from real guests." Signal: Klook 4.7/13 and TourRadar 4.7/13. **Still unmet.**
5. **Awareness:** "I want a Merzouga overview covering why go, how many days and which route." Signal: "merzouga desert tours" returns hubs and a guide page. **Still unmet.** The tour page now links to the Merzouga camp blog post, but that link already existed at baseline.
6. **Decision, logistics (new signal):** "I want to know the pickup time." Signal: CheckYeti /it/ "partenza alle 7:00, prelievo in hotel incluso". The page says only "Departing early" and "we'll confirm the exact meeting time". **Unmet.**

## Personas (Relevance / Clarity / Trust / Action, 25 points each), weakest first. All unchanged
| Persona | R | C | T | A | Total | Top fix |
|---|---|---|---|---|---|---|
| Price-comparer coming from OTAs | 18 | 8 | 8 | 6 | 40 | Add a "From €X pp" price or a "Price on request: fixed quote within X h, no deposit to ask" block |
| Merzouga-first researcher | 10 | 12 | 9 | 10 | 41 | Build a Merzouga hub (owner declined for now) |
| Italian traveler | 18 | 11 | 7 | 8 | 44 | Same price and terms block in IT. Say whether an Italian-speaking guide is available (no mention today) |
| Comfort or luxury seeker | 15 | 9 | 10 | 11 | 45 | Name the camp tier and bathroom type, and add an upgrade note |
| Family with kids | 17 | 13 | 9 | 11 | 50 | Child policy, drive hours per day, camp comfort |
| Private-tour couple (core) | 22 | 13 | 10 | 13 | 58 | Full inclusions, reviews, pickup time, response-time promise |

## Remaining issues by severity
**CRITICAL**
- sxo-01: The featured 3-day Marrakech to Merzouga tour (EN and IT) lists only 3 meal lines as inclusions. The FAQ still says "plus everything else listed in the full inclusions below", which is false for this tour. The owner chose to keep the lists as they are. The FAQ wording, though, is a template in `getTourFaqs` and could be made truthful without touching the lists, e.g. drop the "plus everything else…" clause when there are 3 or fewer items. This is recommended as a separate, low-risk fix.
- sxo-02: There is no price or price-on-request signal, while 100% of the ranking results show prices. This is an owner decision. The "price on request plus reply time" option remains available without publishing numbers.

**HIGH**
- sxo-03: There are no on-page reviews or rating counts (owner decision).
- sxo-04: There is no Merzouga landing page for "merzouga desert tours". /destinations/merzouga returns 404 (owner decision).
- sxo-05: There are no cancellation, deposit or response-time terms near the CTA (owner decision, tied to the /terms placeholder).

**MEDIUM**
- sxo-06: Practical facts are missing: pickup time, camp type and bathroom, drive hours, child policy. The Overview on this tour is still one sentence. Extending the `overview` treatment to this featured tour would be a cheap depth win.
- sxo-07: There is no comparison table and no explainer on private versus shared tours.
- sxo-08: There is a single hero image, with no per-day photos or route map. The untracked `public/images/IMG_*.jpeg` set is still unused.

**LOW**
- sxo-10: The generic "Send Inquiry" CTA appears only at the bottom of the page.
- sxo-09: **RESOLVED.** Destination meta descriptions are now cut at a word boundary.

## Cross-skill
Reviews and E-E-A-T: `/seo content`. Offer schema once prices exist: `/seo schema`. GBP and review counts: `/seo local`. Depth on this tour: `/seo page`.

## Structured findings (audit-data.json, category "Search Experience")
```json
[
 {"id":"sxo-01","severity":"critical","status":"open","title":"Featured 3-day Marrakech-Merzouga tour lists only meals as inclusions; FAQ still falsely references more","pages":["/trip/3-days-desert-tour-from-marrakech-to-merzouga","/it/trip/3-days-desert-tour-from-marrakech-to-merzouga"]},
 {"id":"sxo-02","severity":"critical","status":"open (owner decision)","title":"No price or price-on-request signal while 100% of ranking results show prices","pages":["/trip/*","/trip","/"]},
 {"id":"sxo-03","severity":"high","status":"open (owner decision)","title":"No on-page reviews/rating counts on tour pages","pages":["/trip/*"]},
 {"id":"sxo-04","severity":"high","status":"open (owner decision)","title":"No Merzouga landing page for 'merzouga desert tours' (/destinations/merzouga 404)","pages":[]},
 {"id":"sxo-05","severity":"high","status":"open (owner decision)","title":"No cancellation/deposit/response-time terms near CTA","pages":["/trip/*"]},
 {"id":"sxo-06","severity":"medium","status":"open","title":"Missing practical facts (pickup time, camp type, drive hours, child policy); featured tour Overview still one sentence","pages":["/trip/*"]},
 {"id":"sxo-07","severity":"medium","status":"open","title":"No comparison table or private-vs-shared explainer","pages":["/trip","/destinations/*"]},
 {"id":"sxo-08","severity":"medium","status":"open","title":"Single hero image, no per-day photos or route map","pages":["/trip/*"]},
 {"id":"sxo-09","severity":"low","status":"resolved","title":"Destination meta descriptions now trimmed at word boundary","pages":["/destinations/*"]},
 {"id":"sxo-10","severity":"low","status":"open","title":"Generic 'Send Inquiry' CTA only at page bottom","pages":["/trip/*"]}
]
```
SXO Gap Score: 47/100 (baseline 47/100, change 0).
