import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { langOf, locales, type Lang } from "./i18n.ts";
import { slugify } from "./text.ts";

/**
 * Every page under /content is a Markdown file; its path is its URL.
 * content/guides/b-flute-vs-e-flute.md -> /guides/b-flute-vs-e-flute
 * content/es/index.md -> /es
 */
export type Faq = { q: string; a: string };
export type PageType = "product" | "hub" | "guide" | "service" | "page";
export type Page = {
  path: string;
  lang: Lang;
  /** The English page this one translates. Sets hreflang and the language link. */
  translationOf?: string;
  type: PageType;
  /** <title>, kept under 60 characters */
  title: string;
  h1: string;
  /** Short label for cards, breadcrumbs and links */
  label: string;
  description: string;
  /** Direct answer shown under the H1, written to be quoted by search and AI answers */
  answer: string;
  updated: string;
  published: string;
  parent?: string;
  /** Hubs: list pages under these URL prefixes or exact paths */
  children?: string[];
  order: number;
  faqs: Faq[];
  related: string[];
  sources: { label: string; url: string }[];
  /** Main button under the answer, when it is not the quote form */
  cta?: { label: string; href: string };
  html: string;
  toc: { id: string; text: string }[];
};

const ROOT = path.join(process.cwd(), "content");

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith(".md") ? [path.join(dir, e.name)] : []);
}

function load(file: string): Page {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const toc: Page["toc"] = [];
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      table(token) {
        const row = (cells: typeof token.header, tag: string) =>
          `<tr>${cells.map((c, i) => (tag === "td" && i === 0 ? `<th scope="row">${this.parser.parseInline(c.tokens)}</th>` : `<${tag}${tag === "th" ? ' scope="col"' : ""}>${this.parser.parseInline(c.tokens)}</${tag}>`)).join("")}</tr>`;
        return `<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows.map((r) => row(r, "td")).join("")}</tbody></table></div>\n`;
      },
    },
  });
  const html = marked.parse(content, { async: false });
  const url = "/" + path.relative(ROOT, file).replace(/\\/g, "/").replace(/(\/index)?\.md$/, "");
  return {
    order: 50, faqs: [], related: [], sources: [], label: data.h1, published: "2026-12-23", updated: "2026-12-23", type: "page",
    ...data, path: url, lang: langOf(url), html, toc,
  } as unknown as Page;
}

let cache: Page[] | undefined;
/** Pages of one language. */
export const allPages = (lang: Lang = "en") => everyPage().filter((p) => p.lang === lang);
function everyPage(): Page[] {
  if (!cache || process.env.NODE_ENV === "development") cache = files(ROOT).map(load).sort((a, b) => a.order - b.order || a.path.localeCompare(b.path));
  return cache;
}
export const getPage = (p: string) => everyPage().find((x) => x.path === p);
export function childrenOf(page: Page): Page[] {
  if (!page.children) return [];
  const pages = allPages(page.lang);
  return page.children.flatMap((c) => pages.filter((p) => (c.endsWith("/") ? p.path.startsWith(c) : p.path === c)));
}
const homeLabel: Record<Lang, string> = { en: "Home", es: "Inicio" };
export function crumbs(page: Page): { label: string; path: string }[] {
  const home = locales[page.lang].home;
  if (page.path === home) return [];
  const out = [{ label: page.label, path: page.path }];
  let cur = page;
  while (cur.parent) {
    const up = getPage(cur.parent);
    if (!up) throw new Error(`${cur.path}: unknown parent ${cur.parent}`);
    out.unshift({ label: up.label, path: up.path });
    cur = up;
  }
  return [{ label: homeLabel[page.lang], path: home }, ...out];
}
