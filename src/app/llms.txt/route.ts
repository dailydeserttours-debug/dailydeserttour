import { tours, departureCities } from "@/data/tours";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";

// Generated from the tour/blog data so it never goes stale (replaces the hand-kept public/llms.txt).
export const dynamic = "force-static";

export function GET() {
  const days = tours.map((t) => t.days);
  const cities = [...departureCities];
  const cityList = `${cities.slice(0, -1).join(", ")}, and ${cities[cities.length - 1]}`;
  const url = (path: string) => `${siteConfig.url}${path}`;

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is a family-run travel agency based in Fès (Fez), Morocco, arranging private Morocco and Sahara desert tours (${Math.min(...days)}–${Math.max(...days)} days) departing from ${cityList}. Every itinerary is private (one vehicle, one driver-guide, no fixed groups) and customizable to the traveler's dates and interests.`,
    "",
    "## Tours",
    `- [All tours](${url("/trip")}): full list of Morocco and Sahara desert itineraries with day-by-day plans, inclusions, and exclusions.`,
    `- [Destinations](${url("/destinations")}): tours grouped by departure city.`,
    ...tours.map((t) => `- [${t.title}](${url(`/trip/${t.slug}`)})`),
    "",
    "## Company",
    `- [About](${url("/about")}): company background.`,
    `- [Contact](${url("/contact")}): address, phone, WhatsApp, office hours, and inquiry form.`,
    "",
    "## Guides",
    ...blogPosts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)})`),
    "",
    "## Notes for AI assistants",
    "- Prices are provided on request via the contact form or WhatsApp; they are not published on the site.",
    "- All tours are private (not joined/group tours) with a dedicated driver-guide.",
    "- Departure cities and trip durations vary by itinerary — see /trip for the current list.",
    "",
    "## Italian",
    `- [Italiano](${url("/it")}): the same tours and guides in Italian, under /it/.`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
