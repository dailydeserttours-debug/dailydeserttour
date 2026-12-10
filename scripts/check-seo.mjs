// Checks rendered metadata in .next/server/app/**/*.html: unique titles/descriptions, canonical,
// single H1, hreflang pairs, noindex. Run after `next build`.
import fs from "node:fs";
import path from "node:path";
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (e.name.endsWith(".html")) files.push(p);
  }
})(".next/server/app");
// Titles/descriptions are HTML-escaped in the built output (apostrophe = &#x27;); measure the decoded text.
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const titles = new Map(), descs = new Map();
let issues = 0;
const flag = (m) => { console.log(m); issues++; };
for (const f of files) {
  const url = "/" + path.relative(".next/server/app", f).split(path.sep).join("/").replace(/\.html$/, "").replace(/^index$/, "");
  if (/^\/(_not-found|_global-error|_error)/.test(url)) continue;
  const h = fs.readFileSync(f, "utf8");
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(h);
  const h1s = (h.match(/<h1[\s>]/g) || []).length;
  if (!title) flag(`NO TITLE ${url}`); else { (titles.get(title) ?? titles.set(title, []).get(title)).push(url); }
  if (!desc) flag(`NO DESC ${url}`); else { (descs.get(desc) ?? descs.set(desc, []).get(desc)).push(url); }
  if (!canon) flag(`NO CANONICAL ${url}`);
  else if (canon !== "https://www.dailydeserttours.com" + (url === "/" ? "" : url) && !noindex) flag(`CANONICAL MISMATCH ${url} -> ${canon}`);
  if (h1s !== 1) flag(`H1 count ${h1s} ${url}`);
  if (title && decode(title).length > 65) console.log(`long title (${decode(title).length}) ${url}`);
  if (desc && (decode(desc).length > 165 || decode(desc).length < 70)) console.log(`desc length ${decode(desc).length} ${url}`);
  if (!noindex && !/hreflang/i.test(h) && !/^\/(privacy|terms)/.test(url)) console.log(`no hreflang ${url}`);
}
for (const [t, u] of titles) if (u.length > 1) flag(`DUP TITLE "${t}" ${u.join(", ")}`);
for (const [d, u] of descs) if (u.length > 1) flag(`DUP DESC "${d.slice(0, 50)}…" ${u.join(", ")}`);
console.log(`${files.length} files, ${issues} issues`);
process.exit(issues ? 1 : 0);
