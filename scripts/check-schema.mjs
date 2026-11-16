// Offline JSON-LD validation of the built HTML (.next/server/app): required properties per type, FAQ visible on page,
// no invented ratings/offers, no duplicate blocks. Not a substitute for Google Rich Results Test. Run after `next build`.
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

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&rsquo;/g, "’").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const norm = (s) => decode(String(s)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();

const issues = [];
const typeCounts = {};
let blocks = 0;
const add = (sev, page, msg) => issues.push(`${sev} ${page}: ${msg}`);
const need = (page, node, type, keys, sev = "ERROR") => {
  for (const k of keys) if (node[k] === undefined || node[k] === "" || (Array.isArray(node[k]) && !node[k].length)) add(sev, page, `${type} missing "${k}"`);
};

for (const f of files) {
  const rel = "/" + path.relative(root, f).split(path.sep).join("/").replace(/\.html$/, "").replace(/(^|\/)index$/, "");
  if (rel.startsWith("/_")) continue;
  const html = fs.readFileSync(f, "utf8");
  const scripts = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const visible = norm(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " "));
  const seen = {};
  for (const raw of scripts) {
    blocks++;
    let data;
    try { data = JSON.parse(raw); } catch { add("ERROR", rel, "invalid JSON-LD"); continue; }
    const nodes = Array.isArray(data) ? data : data["@graph"] ? data["@graph"] : [data];
    for (const n of nodes) {
      if (n["@context"] === undefined && !data["@context"]) add("ERROR", rel, "missing @context");
      const t = Array.isArray(n["@type"]) ? n["@type"].join("+") : n["@type"];
      typeCounts[t] = (typeCounts[t] || 0) + 1;
      seen[t] = (seen[t] || 0) + 1;
      // never-invent rules
      for (const bad of ["aggregateRating", "review", "offers", "price", "priceRange", "award"]) if (JSON.stringify(n).includes(`"${bad}"`)) add("ERROR", rel, `${t} contains "${bad}" (not backed by site content)`);
      switch (t) {
        case "TravelAgency":
          need(rel, n, t, ["name", "url", "address", "telephone"]);
          need(rel, n, t, ["image", "logo", "openingHoursSpecification"], "WARN");
          if (n.address) need(rel, n.address, "PostalAddress", ["streetAddress", "addressLocality", "addressCountry"]);
          break;
        case "WebSite": need(rel, n, t, ["name", "url"]); break;
        case "BreadcrumbList": {
          need(rel, n, t, ["itemListElement"]);
          (n.itemListElement || []).forEach((li, i) => {
            if (li.position !== i + 1) add("ERROR", rel, `Breadcrumb position ${li.position} != ${i + 1}`);
            if (!li.name) add("ERROR", rel, "Breadcrumb item without name");
            const item = li.item;
            const url = typeof item === "string" ? item : item?.["@id"];
            if (!url && i < n.itemListElement.length - 1) add("ERROR", rel, `Breadcrumb ${i + 1} missing item URL`);
            if (url && !/^https:\/\/www\.dailydeserttours\.com/.test(url)) add("ERROR", rel, `Breadcrumb URL not canonical host: ${url}`);
          });
          break;
        }
        case "FAQPage":
          need(rel, n, t, ["mainEntity"]);
          (n.mainEntity || []).forEach((q) => {
            if (q["@type"] !== "Question" || !q.name || !q.acceptedAnswer?.text) add("ERROR", rel, "malformed FAQ Question/Answer");
            else {
              if (!visible.includes(norm(q.name))) add("ERROR", rel, `FAQ question not visible on page: "${q.name.slice(0, 50)}"`);
              const ans = norm(q.acceptedAnswer.text).slice(0, 40);
              if (!visible.includes(ans)) add("WARN", rel, `FAQ answer start not found verbatim on page: "${ans}"`);
            }
          });
          break;
        case "BlogPosting":
          need(rel, n, t, ["headline", "datePublished", "author", "image", "mainEntityOfPage"]);
          need(rel, n, t, ["publisher", "dateModified"], "WARN");
          if (n.headline && String(n.headline).length > 110) add("WARN", rel, `headline ${String(n.headline).length} chars (>110)`);
          break;
        case "TouristTrip": need(rel, n, t, ["name", "description"]); need(rel, n, t, ["itinerary", "touristType", "provider"], "WARN"); break;
        case "TouristDestination": need(rel, n, t, ["name", "description"]); break;
        case "AboutPage": case "ContactPage": case "WebPage": case "CollectionPage": need(rel, n, t, ["name"]); break;
        default: add("INFO", rel, `unreviewed type ${t}`);
      }
    }
  }
  for (const [t, c] of Object.entries(seen)) if (c > 1 && !["ListItem", "Question"].includes(t)) add("ERROR", rel, `duplicate ${t} block x${c}`);
  if (!scripts.length) add("WARN", rel, "no JSON-LD");
}
console.log("pages", files.length, "json-ld blocks", blocks);
console.log("types", JSON.stringify(typeCounts));
const by = (s) => issues.filter((i) => i.startsWith(s));
console.log("ERRORS", by("ERROR").length, "WARN", by("WARN").length, "INFO", by("INFO").length);
const group = {};
for (const i of issues) { const k = i.replace(/^(\w+) [^:]+:/, "$1:"); group[k] = (group[k] || []); group[k].push(i.split(":")[0].split(" ")[1]); }
for (const [k, v] of Object.entries(group)) console.log(`${v.length}x ${k}   e.g. ${v.slice(0, 3).join(", ")}`);
if (issues.some((i) => i.startsWith("ERROR"))) process.exit(1);
