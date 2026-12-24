import { existsSync, readFileSync } from "node:fs";

const pages = ["index", "sales", "laptops", "printers", "parts", "services", "refills", "404"];
const documents = Object.fromEntries(pages.map(name => [name, readFileSync(name + ".html", "utf8")]));
documents.credits = readFileSync("public/credits/index.html", "utf8");
const ids = Object.fromEntries(Object.entries(documents).map(([name, html]) => [
  name, new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1])),
]));
const errors = [];
for (const [name, html] of Object.entries(documents)) {
  const seen = new Set();
  for (const match of html.matchAll(/\bid=["']([^"']+)["']/g)) {
    if (seen.has(match[1])) errors.push(`${name}: duplicate ID ${match[1]}`);
    seen.add(match[1]);
  }
  for (const match of html.matchAll(/<(a|img|script|link)\b[^>]*?\b(href|src)=["']([^"']+)["'][^>]*>/g)) {
    const raw = match[3].replace(/&amp;/g, "&");
    if (/^(https?:|mailto:|tel:|data:|\/\/)/i.test(raw)) continue;
    let url;
    try { url = new URL(raw, "https://site.test/" + (name === "index" ? "" : name)); }
    catch { errors.push(`${name}: invalid URL ${raw}`); continue; }
    const pathname = decodeURIComponent(url.pathname);
    const route = pathname === "/" ? "index" : pathname.slice(1);
    if (ids[route]) {
      if (url.hash && !ids[route].has(decodeURIComponent(url.hash.slice(1)))) {
        errors.push(`${name}: missing anchor ${raw}`);
      }
    } else {
      const file = pathname.startsWith("/src/") ? pathname.slice(1) : "public" + pathname;
      if (!existsSync(file)) errors.push(`${name}: missing file or route ${raw}`);
    }
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Checked ${Object.keys(documents).length} pages. Local links, anchors and assets are valid.`);
}
