/** Checks the built HTML of every page in the sitemap, the way a search engine reads it. Run after a build: npm run check:site */
import fs from "node:fs";
import path from "node:path";
import { langOf, langs, locales } from "../lib/i18n.ts";
import { findRoute, hreflang, routes } from "../lib/routes.ts";
import { site } from "../lib/site.ts";

const OUT = path.join(process.cwd(), ".next/server/app");
const abs = (p: string) => (p === "/" ? site.url : site.url + p);
const decode = (s: string) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const strip = (h: string) => decode(h.replace(/<(script|style|nav)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const errors: string[] = [];
const all = routes();
const known = new Set(all.map((r) => r.path));
const linkedFrom = new Map<string, Set<string>>();
const unique = new Map<string, string>();
const shingles = new Map<string, Set<string>>();
let shortest = { path: "", words: Infinity };

// Forms, legal and contact pages do one job and may be short.
const mayBeShort = /^\/(get-quote|request-samples|contact|privacy|es\/(solicitar-|privacidad|contacto))/;
// Index pages repeat the summaries of the pages they list.
const isIndex = (p: string) => ["/", "/faq", "/guides", "/compare", "/industries", "/business-hub", "/start", "/franchises", "/equipment", "/tools"].includes(findRoute(p)?.translationOf ?? p);

for (const r of all) {
  const err = (m: string) => errors.push(`${r.path}: ${m}`);
  const file = path.join(OUT, r.path === "/" ? "index.html" : `${r.path}.html`);
  if (!fs.existsSync(file)) { err("was not built as a static page"); continue; }
  const html = fs.readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>"));
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  const tag = (re: RegExp) => decode(head.match(re)?.[1] ?? "");
  const property = (k: string) => tag(new RegExp(`<meta (?:property|name)="${k}" content="([^"]*)"`));
  const is = (name: string, got: string, want: string) => { if (got !== want) err(`${name} is "${got}", expected "${want}"`); };

  // Head
  const title = tag(/<title>([^<]*)<\/title>/), description = property("description");
  if (!title || title.length > 60) err(`title is ${title.length} characters`);
  if (description.length < 90 || description.length > 160) err(`description is ${description.length} characters`);
  is("lang", html.match(/<html\b[^>]*?\slang="([^"]+)"/)?.[1] ?? "", locales[r.lang].htmlLang);
  is("canonical", tag(/<link rel="canonical" href="([^"]+)"/), abs(r.path));
  if (/noindex/.test(property("robots"))) err("is noindex but in the sitemap");
  const alternates = Object.fromEntries([...head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => [m[1], m[2]]));
  for (const [l, p] of Object.entries(hreflang(r.path))) {
    is(`hreflang ${l}`, alternates[l] ?? "", abs(p));
    if (JSON.stringify(hreflang(p)) !== JSON.stringify(hreflang(r.path))) err(`hreflang is not returned by ${p}`);
  }
  is("og:title", property("og:title"), title); is("og:description", property("og:description"), description); is("og:url", property("og:url"), abs(r.path));
  is("og:locale", property("og:locale"), locales[r.lang].og); is("twitter:card", property("twitter:card"), "summary_large_image"); is("twitter:title", property("twitter:title"), title);
  const image = property("og:image").replace(site.url, "");
  if (!image || !fs.existsSync(path.join(OUT, `${image}.body`))) err(`share image ${image} was not built`);

  // Headings
  const levels = [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (levels.filter((l) => l === 1).length !== 1 || levels[0] !== 1) err("needs one h1, before the other headings");
  if (levels.some((l, i) => i && l > levels[i - 1] + 1)) err(`skips a heading level: ${levels.join("")}`);
  const h1 = strip(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "");
  for (const [k, v] of [["title", title], ["description", description], ["h1", h1], ["share image", image]]) {
    if (unique.has(k + v)) err(`${k} is the same as on ${unique.get(k + v)}`);
    unique.set(k + v, r.path);
  }

  // Images: described, sized (no layout shift) and present
  const imgs = [...main.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  if (!imgs.length && !mayBeShort.test(r.path)) err("has no photo");
  for (const img of imgs) {
    if (!/\salt="[^"]{10,}"/.test(img) || !/\swidth="\d+"/.test(img) || !/\sheight="\d+"/.test(img)) err(`photo needs alt, width and height: ${img.slice(0, 90)}`);
    for (const [src] of img.matchAll(/\/photos\/[\w-]+\.webp/g)) if (!fs.existsSync(path.join(process.cwd(), "public", src))) err(`photo ${src} is missing`);
  }

  // Structured data
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])["@graph"]) as Record<string, unknown>[];
  const ids = new Set(nodes.map((n) => n["@id"]).filter(Boolean));
  const find = (id: string) => nodes.find((n) => n["@id"] === `${abs(r.path)}#${id}`);
  const webpage = find("webpage");
  if (!webpage) err("has no WebPage data");
  const refs = (v: unknown): string[] => (Array.isArray(v) ? v.flatMap(refs) : v && typeof v === "object" ? (Object.keys(v).join() === "@id" ? [(v as { "@id": string })["@id"]] : Object.entries(v).flatMap(([k, x]) => (k === "translationOfWork" ? [] : refs(x)))) : []);
  for (const id of refs(nodes)) if (!ids.has(id)) err(`structured data points to missing ${id}`);
  const isHome = langs.some((l) => locales[l].home === r.path);
  const crumbs = find("breadcrumb")?.itemListElement as { item: string }[] | undefined;
  if (isHome ? crumbs : crumbs?.at(-1)?.item !== abs(r.path)) err("breadcrumb data does not match the page");
  if (crumbs && new Set(crumbs.map((c) => c.item)).size !== crumbs.length) err("breadcrumb repeats a page");
  if (!isHome && !/<ol class="flex flex-wrap/.test(main)) err("shows no breadcrumb");
  const text = strip(main);
  for (const q of (find("faq")?.mainEntity ?? []) as { name: string; url: string; acceptedAnswer: { text: string } }[]) {
    if (!text.includes(q.name) || !text.includes(q.acceptedAnswer.text)) err(`FAQ data is not visible on the page: ${q.name}`);
    if (!main.includes(`id="${q.url.split("#")[1]}"`)) err(`FAQ link has no target: ${q.url}`);
  }

  // Links and content
  for (const [, href] of main.matchAll(/href="(\/[^"#?]*)/g)) {
    if (!known.has(href) && !/\.xlsx$/.test(href)) err(`links to ${href}, which is not a page`);
    else if (known.has(href) && langOf(href) !== r.lang) err(`links to ${href}, which is in another language`);
    if (href !== r.path) linkedFrom.set(href, (linkedFrom.get(href) ?? new Set()).add(r.path));
  }
  const words = text.split(" ").length;
  if (!mayBeShort.test(r.path) && words < 250) err(`has only ${words} words`);
  if (!mayBeShort.test(r.path) && words < shortest.words) shortest = { path: r.path, words };
  const w = text.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").split(/\s+/);
  if (!isIndex(r.path)) shingles.set(r.path, new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(" "))));
}

for (const r of all) if ((linkedFrom.get(r.path)?.size ?? 0) < 2 && !/priva/.test(r.path)) errors.push(`${r.path}: only ${linkedFrom.get(r.path)?.size ?? 0} page links to it in the text`);
let closest = { pair: "", share: 0 };
const list = [...shingles];
list.forEach(([a, sa], i) => list.slice(i + 1).forEach(([b, sb]) => {
  let same = 0;
  for (const x of sa) if (sb.has(x)) same++;
  const share = same / Math.min(sa.size, sb.size);
  if (share > closest.share) closest = { pair: `${a} and ${b}`, share };
  if (share > 0.35) errors.push(`${a}: ${Math.round(share * 100)}% of its text is also on ${b}`);
}));

// Sitemap, robots, llms.txt
const body = (f: string) => fs.readFileSync(path.join(OUT, `${f}.body`), "utf8");
const locs = [...body("sitemap.xml").matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
if (locs.sort().join() !== all.map((r) => abs(r.path)).sort().join()) errors.push("sitemap.xml does not list exactly the site's pages");
if (!body("robots.txt").includes(`Sitemap: ${site.url}/sitemap.xml`) || /Disallow: \/\s*$/m.test(body("robots.txt"))) errors.push("robots.txt blocks the site or misses the sitemap");
for (const r of all) if (r.translationOf === undefined && "type" in r && r.type !== "hub" && r.type !== "page" && !body("llms.txt").includes(`(${abs(r.path)})`)) errors.push(`${r.path}: missing from llms.txt`);

if (errors.length) { console.error(errors.join("\n")); console.error(`${errors.length} problems`); process.exit(1); }
console.log(`${all.length} pages checked (${langs.map((l) => `${l} ${all.filter((r) => r.lang === l).length}`).join(", ")}). Shortest: ${shortest.path}, ${shortest.words} words. Most alike: ${closest.pair}, ${Math.round(closest.share * 100)}%.`);
