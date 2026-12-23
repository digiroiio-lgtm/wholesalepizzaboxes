import { allPages, childrenOf, getPage, type Page } from "./content.ts";
import { defaultLang, langs, locales, type Lang } from "./i18n.ts";
import { staticPages, type PageInfo } from "./pages.ts";

/** Every public page, in every language. */
export const routes = (): PageInfo[] => [...staticPages, ...langs.flatMap((l) => allPages(l))];
export const findRoute = (path: string) => routes().find((r) => r.path === path);

/** Language versions of a page, itself included: { en: "/sizes", es: "/es/medidas" }. */
export function versions(path: string): Partial<Record<Lang, string>> {
  const all = routes();
  const original = all.find((r) => r.path === path)?.translationOf ?? path;
  return Object.fromEntries(all.filter((r) => r.path === original || r.translationOf === original).map((r) => [r.lang, r.path]));
}
/** hreflang map. x-default is the English version. */
export function hreflang(path: string): Record<string, string> {
  const v = versions(path);
  const out: Record<string, string> = {};
  for (const l of langs) if (v[l]) out[locales[l].hreflang] = v[l];
  out["x-default"] = v[defaultLang] ?? path;
  return out;
}
/** Both directions, for the language link in the header. */
export const languagePairs = (): Record<string, string> =>
  Object.fromEntries(routes().flatMap((r) => (r.translationOf ? [[r.path, r.translationOf], [r.translationOf, r.path]] : [])));

/** Hand-picked links first, then the next pages of the same section, so no page is left without links. */
export function readNext(page: Page): PageInfo[] {
  const picked = page.related.map((p) => findRoute(p)).filter((p) => !!p);
  const section = page.parent ? childrenOf(getPage(page.parent)!) : [];
  const at = section.findIndex((p) => p.path === page.path);
  const siblings = [...section.slice(at + 1), ...section.slice(0, Math.max(at, 0))].filter((p) => !page.related.includes(p.path)).slice(0, 3);
  return [...picked, ...siblings];
}
