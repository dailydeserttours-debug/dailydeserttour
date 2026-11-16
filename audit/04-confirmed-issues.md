# Issues
| ID | Sev | URL | Status | Evidence / root cause | Fix status |
|---|---|---|---|---|---|
| A | Med | /trip/3-days-desert-tour-from-fes-to-merzouga | CONFIRMED (slug only) | Title, summary and itinerary all say Fes -> Marrakech via Merzouga; slug says "to-merzouga" | OWNER APPROVAL REQUIRED (URL change) |
| B | Med | tours with `meetingPoint` | CONFIRMED | Every such tour shows the Fes office as "Meeting Point"; itineraries say hotel/riad transfer | OWNER APPROVAL REQUIRED |
| C | High | /terms | CONFIRMED | Visible placeholder banner; page noindexed and not in sitemap | OWNER APPROVAL REQUIRED (legal text) |
| D | High | all enquiry forms | CONFIRMED | "Message sent!" shown on FormSubmit 2xx; unactivated forms can still return 2xx; honeypot path shows success | Wording FIXED (commit 57ef234). Delivery NOT verified: needs FormSubmit activation check |
| E | Med | unknown URLs | CONFIRMED | No not-found/error files | FIXED (5152b1a); 404 status + noindex verified locally |
| F | Med | 25 tour pages, /trip | CONFIRMED | Titles 67-97 chars (+ " \| Daily Desert Tours"); /trip description 206 chars | Needs owner OK to shorten tour names |
| G | Low | hero | CONFIRMED | All 4 slide images loaded at once | FIXED (57cf5e7); LCP effect NOT measured |
| H | Info | site | CONFIRMED | Only Vercel Analytics; no GA4/GTM | NEEDS ACCESS (measurement ID) |
| I | Low | /privacy | CONFIRMED | noindexed, 38-char description | Owner review |
| J | Low | 6-days-desert-tour-from-agadir | CONFIRMED (validator warning) | Title destination not in last day/summary | OWNER APPROVAL REQUIRED |
