// Verifies internal [label](/path) links in content data resolve to a built page.
import fs from "node:fs";
const built = new Set();
(function walk(d, base = "") {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) walk(`${d}/${e.name}`, `${base}/${e.name}`);
    else if (e.name.endsWith(".html")) built.add((base + "/" + e.name.replace(/\.html$/, "")).replace(/\/index$/, "") || "/");
  }
})(".next/server/app");
let bad = 0, total = 0;
for (const f of ["tours", "tours.it", "blog", "blog.it", "site", "site.it"]) {
  const src = fs.readFileSync(`src/data/${f}.ts`, "utf8");
  for (const m of src.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    total++;
    const p = m[1].split("#")[0].replace(/\/$/, "") || "/";
    if (!built.has(p)) { console.log(`BROKEN ${f}: ${m[1]}`); bad++; }
  }
}
console.log(`${total} internal links, ${bad} broken`);
process.exit(bad ? 1 : 0);
