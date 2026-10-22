// Parses every JSON-LD block in the production build output (.next/server/app/**/*.html)
// and flags invalid JSON, duplicate @type per page, and non-canonical URLs.
import fs from "node:fs";
import path from "node:path";

const root = ".next/server/app";
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) files.push(p);
  }
})(root);

let problems = 0;
const typeTally = {};
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const seen = {};
  for (const b of blocks) {
    let j;
    try { j = JSON.parse(b); } catch { console.log("INVALID JSON", f); problems++; continue; }
    const t = j["@type"];
    seen[t] = (seen[t] || 0) + 1;
    typeTally[t] = (typeTally[t] || 0) + 1;
    if (/"@type":"(Review|AggregateRating)"|"(aggregateRating|review)":/.test(JSON.stringify(j))) { console.log("REVIEW/RATING schema in", f); problems++; }
    for (const m of JSON.stringify(j).matchAll(/"(?:url|item|@id)":"(https?:[^"]+)"/g))
      if (!m[1].startsWith("https://www.dailydeserttours.com")) { console.log("offsite id/url", m[1], f); }
  }
  for (const [t, n] of Object.entries(seen)) if (n > 1 && t !== "BreadcrumbList") { console.log(`duplicate ${t} x${n}`, f); problems++; }
}
console.log(files.length, "pages", JSON.stringify(typeTally), `${problems} problems`);
process.exit(problems ? 1 : 0);
