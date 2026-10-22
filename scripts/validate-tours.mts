// Lightweight data checks for tours (EN + IT). Run: node --experimental-strip-types scripts/validate-tours.mts
// Errors fail the run; warnings flag ambiguous records for human review (never auto-fixed).
import { tours, departureCities, destinations } from "../src/data/tours.ts";
import { toursIt } from "../src/data/tours.it.ts";

const errors: string[] = [];
const warnings: string[] = [];
const err = (s: string) => errors.push(s);
const warn = (s: string) => warnings.push(s);

const slugs = new Set<string>();
for (const t of tours) {
  if (slugs.has(t.slug)) err(`duplicate slug: ${t.slug}`);
  slugs.add(t.slug);
  if (!t.departureCity) err(`${t.slug}: missing departureCity`);
  if (!Number.isInteger(t.days) || t.days < 1) err(`${t.slug}: invalid days ${t.days}`);
  if (t.nights !== t.days - 1) warn(`${t.slug}: nights (${t.nights}) != days-1 (${t.days - 1})`);
  if (t.itinerary.length !== t.days) err(`${t.slug}: ${t.itinerary.length} itinerary days but days=${t.days}`);
  t.itinerary.forEach((d, i) => {
    if (d.day !== i + 1) err(`${t.slug}: itinerary day numbering broken at index ${i} (day=${d.day})`);
    if (!d.title || !d.description) err(`${t.slug}: day ${d.day} missing title/description`);
  });
  if (!t.summary || t.summary.length < 60) err(`${t.slug}: summary missing/too short`);
  if (!t.highlights.length) err(`${t.slug}: no highlights`);
  if (!t.included.length || !t.excluded.length) err(`${t.slug}: empty included/excluded`);
  if (!t.title.toLowerCase().includes(`${t.days}`)) warn(`${t.slug}: title lacks duration "${t.days}": ${t.title}`);
  // Route sanity: title "from X to Y" — Y should appear in the final itinerary day or summary.
  const m = t.title.match(/\bto ([A-Z][\w' ]+?)(?: via|$| with|,)/);
  if (m) {
    const dest = m[1].trim();
    const last = t.itinerary.at(-1)!;
    if (!`${last.title} ${last.description} ${t.summary}`.includes(dest)) warn(`${t.slug}: title destination "${dest}" not found in last day/summary`);
  }
  if (t.meetingPoint && t.meetingPoint.includes("Derb Skallia") && t.departureCity !== "Fes") warn(`${t.slug}: meetingPoint is the Fes office but departs from ${t.departureCity}`);
  if (!t.title.includes(t.departureCity) && !t.summary.includes(t.departureCity)) warn(`${t.slug}: departureCity "${t.departureCity}" not in title/summary`);
}

// EN/IT parity: same slugs, cities, durations, itinerary length.
const itBySlug = new Map(toursIt.map((t) => [t.slug, t]));
if (toursIt.length !== tours.length) err(`tour count mismatch EN=${tours.length} IT=${toursIt.length}`);
for (const t of tours) {
  const it = itBySlug.get(t.slug);
  if (!it) { err(`${t.slug}: missing Italian translation`); continue; }
  if (it.departureCity !== t.departureCity) err(`${t.slug}: IT departureCity differs`);
  if (it.days !== t.days || it.nights !== t.nights) err(`${t.slug}: IT days/nights differ`);
  if (it.itinerary.length !== t.itinerary.length) err(`${t.slug}: IT itinerary length differs`);
  if (!!it.meetingPoint !== !!t.meetingPoint) warn(`${t.slug}: meetingPoint present in only one locale`);
}

// Destinations: counts must match real tours.
for (const d of destinations) {
  const n = tours.filter((t) => t.departureCity === d.city).length;
  if (d.tourCount !== n) err(`destination ${d.slug}: tourCount ${d.tourCount} != ${n}`);
}
if (destinations.length !== departureCities.length) err("destinations/departureCities length mismatch");

console.log(`${tours.length} tours, ${departureCities.length} cities`);
warnings.forEach((w) => console.log("WARN ", w));
errors.forEach((e) => console.log("ERROR", e));
console.log(`${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
