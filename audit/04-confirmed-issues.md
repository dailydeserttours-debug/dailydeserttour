# Issues (updated after owner instruction "fix all")
| ID | Sev | URL | Status | Evidence / root cause | Fix status |
|---|---|---|---|---|---|
| A | Med | /trip/3-days-desert-tour-from-fes-to-merzouga | CONFIRMED (slug only) | Title, summary and itinerary all end in Marrakech; slug said "to-merzouga" | FIXED: slug now `3-days-desert-tour-from-fes-to-marrakech` (EN+IT, image dir, blog links); 308 redirects from old EN and IT URLs verified locally; new URL in sitemap |
| B | Med | 6 Fes tours | CONFIRMED | Fes office shown as "Meeting Point" while itineraries say hotel/riad transfer | FIXED per owner answer: "Your hotel or riad in Fes" / "Il tuo hotel o riad a Fes"; label "Pickup" (EN+IT). Itineraries unchanged |
| C | High | /terms | CONFIRMED | Visible placeholder; noindexed, not in sitemap | NOT FIXED: legal text must come from the owner. Fill-in outline in `19-legal-drafts-for-owner.md` |
| D | High | all enquiry forms | CONFIRMED | "Sent!" claimed on FormSubmit 2xx | Wording FIXED. Inbox delivery NOT verified (needs a test enquiry) |
| E | Med | unknown URLs | CONFIRMED | No not-found/error files | FIXED, verified locally |
| F | Med | tour pages, /trip | CONFIRMED | Tour names up to 72 chars + 20-char brand suffix | PARTLY FIXED: suffix dropped when name > 40 chars (no tour renamed); /trip title/description shortened (EN+IT). Still over ~60 chars: 5 EN and 14 IT tour pages (long names need renaming, owner call). Blog/destination meta untouched |
| G | Low | hero | CONFIRMED | All slide images loaded at once | FIXED; LCP effect not measurable (see 09) |
| H | Info | site | CONFIRMED | Only Vercel Analytics | NEEDS ACCESS (GA4 ID) |
| I | Low | /privacy | CONFIRMED | Placeholder, noindex, 38-char description | NOT FIXED: owner text needed; outline in 19 |
| J | Low | 6-days-desert-tour-from-agadir | CONFIRMED | Title "from Agadir to Merzouga and Marrakech" vs itinerary Agadir -> Marrakech -> Merzouga -> Ouarzazate -> Agadir (round trip) | FIXED: title now "from Agadir via Marrakech and Merzouga" (EN+IT, one blog link label); route/duration untouched; validate:tours 0 warnings |
| K | Low | header | CONFIRMED | Logo fetched at up to 3840px | FIXED |
