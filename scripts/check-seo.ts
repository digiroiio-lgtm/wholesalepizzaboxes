/** Checks content rules that search engines and visitors notice. Run: npm run check:seo */
import { allPages, childrenOf } from "../lib/content.ts";
import { langs } from "../lib/i18n.ts";
import { staticPages } from "../lib/pages.ts";
import { routes } from "../lib/routes.ts";

const pages = langs.flatMap((l) => allPages(l));
const known = new Set(["/pizza-box-rfp-template.xlsx", ...staticPages.map((p) => p.path), ...pages.map((p) => p.path)]);
const errors: string[] = [];
const seen = new Map<string, string>();
const questions = new Map<string, string>();
const reachable = new Set(pages.flatMap((p) => childrenOf(p).map((c) => c.path)));

for (const p of staticPages) for (const v of [`title:${p.title}`, `h1:${p.h1}`, `description:${p.description}`]) seen.set(v, p.path);
const translated = new Map<string, string>();
for (const r of routes()) if (r.translationOf) {
  const key = `${r.lang}:${r.translationOf}`;
  if (!known.has(r.translationOf)) errors.push(`${r.path}: translationOf points to missing page ${r.translationOf}`);
  if (translated.has(key)) errors.push(`${r.path}: ${r.translationOf} is already translated by ${translated.get(key)}`);
  translated.set(key, r.path);
}

for (const p of pages) {
  const err = (m: string) => errors.push(`${p.path}: ${m}`);
  if (!p.title || p.title.length > 60) err(`title is ${p.title?.length} characters, limit 60`);
  if (!p.description || p.description.length < 90 || p.description.length > 160) err(`description is ${p.description?.length} characters, use 90 to 160`);
  if (!p.h1 || !p.answer) err("needs h1 and answer");
  if (/<h1/.test(p.html)) err("body contains a second h1");
  for (const [kind, v] of [["title", p.title], ["h1", p.h1], ["description", p.description]]) {
    const key = `${kind}:${v}`;
    if (seen.has(key)) err(`${kind} is the same as on ${seen.get(key)}`);
    seen.set(key, p.path);
  }
  for (const f of p.faqs) {
    if (questions.has(f.q)) err(`question "${f.q}" is also on ${questions.get(f.q)}`);
    questions.set(f.q, p.path);
  }
  const links = [...p.html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]);
  for (const l of [...links, ...p.related, ...(p.parent ? [p.parent] : [])]) if (!known.has(l)) err(`links to missing page ${l}`);
  if (p.parent && !reachable.has(p.path)) err(`is not listed on its parent ${p.parent}`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`${pages.length} content pages checked, no problems found.`);
