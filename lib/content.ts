import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { equipmentTable } from "./equipment.ts";
import { franchiseTable } from "./franchises.ts";
import { Marked, Renderer } from "marked";
import { iconSvg, topicIcon, type IconName } from "./icons.ts";
import { langOf, locales, type Lang } from "./i18n.ts";
import { photoAttrs, photosOf } from "./photos.ts";
import { slugify } from "./text.ts";

/**
 * Every page under /content is a Markdown file; its path is its URL.
 * content/guides/b-flute-vs-e-flute.md -> /guides/b-flute-vs-e-flute
 * content/es/index.md -> /es
 */
export type Faq = { q: string; a: string };
export type PageType = "product" | "hub" | "guide" | "service" | "tool" | "page";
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

const urlOf = (file: string) => "/" + path.relative(ROOT, file).replace(/\\/g, "/").replace(/(\/index)?\.md$/, "");
const sections = (markdown: string) => [...markdown.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
/** A translation with the same sections as its original takes the original's icons. */
function headingIcons(markdown: string, translationOf?: string): IconName[] {
  const own = sections(markdown);
  const original = translationOf && files(ROOT).find((f) => urlOf(f) === translationOf);
  const source = original ? sections(matter(fs.readFileSync(original, "utf8")).content) : own;
  return (source.length === own.length ? source : own).map(topicIcon);
}

function load(file: string): Page {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const toc: Page["toc"] = [];
  const icons = headingIcons(content, data.translationOf);
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = slugify(text);
        const icon = depth === 2 ? `<span class="icon-tile">${iconSvg(icons[toc.length], 22)}</span>` : "";
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${icon}${icon ? "<span>" : ""}${this.parser.parseInline(tokens)}${icon ? "</span>" : ""}</h${depth}>\n`;
      },
      // Numbered lists become steps. Lists where every item opens with a bold phrase become cards.
      list(token) {
        const first = (i: typeof token.items[number]) => { const t = i.tokens[0]; return t && "tokens" in t ? t.tokens?.[0]?.type : undefined; };
        const cards = token.items.length > 2 && token.items.every((i: typeof token.items[number]) => first(i) === "strong");
        const html = Renderer.prototype.list.call(this, token);
        return token.ordered ? html.replace("<ol", '<ol class="steps"') : cards ? html.replace("<ul", '<ul class="points"') : html;
      },
      table(token) {
        const row = (cells: typeof token.header, tag: string) =>
          `<tr>${cells.map((c, i) => (tag === "td" && i === 0 ? `<th scope="row">${this.parser.parseInline(c.tokens)}</th>` : `<${tag}${tag === "th" ? ' scope="col"' : ""}>${this.parser.parseInline(c.tokens)}</${tag}>`)).join("")}</tr>`;
        return `<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows.map((r) => row(r, "td")).join("")}</tbody></table></div>\n`;
      },
    },
  });
  const url = urlOf(file);
  const html = withPhoto(marked.parse(content.replace(/^\[\[equipment:([\w,]+)\]\]$/gm, (_, groups) => equipmentTable(groups.split(","))).replace(/^\[\[franchises:(\w+)\]\]$/gm, (_, kind) => franchiseTable(kind)), { async: false }), { path: url, translationOf: data.translationOf });
  return {
    order: 50, faqs: [], related: [], sources: [], label: data.h1, published: "2026-12-23", updated: "2026-12-23", type: "page",
    ...data, path: url, lang: langOf(url), html, toc,
  } as unknown as Page;
}

/** Puts the page's second photo before its third section, when the page is long enough to need the pause. */
function withPhoto(html: string, page: { path: string; translationOf?: string }): string {
  const name = photosOf(page)[1];
  const at = [...html.matchAll(/<h2 /g)][2]?.index;
  if (!name || at === undefined) return html;
  const attrs = Object.entries(photoAttrs(name, langOf(page.path))).map(([k, v]) => `${k.toLowerCase()}="${v}"`).join(" ");
  return `${html.slice(0, at)}<img ${attrs} sizes="(min-width: 1024px) 720px, 92vw" loading="lazy" decoding="async" class="photo photo-wide">\n${html.slice(at)}`;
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
  while (cur.parent && cur.parent !== home) {
    const up = getPage(cur.parent);
    if (!up) throw new Error(`${cur.path}: unknown parent ${cur.parent}`);
    out.unshift({ label: up.label, path: up.path });
    cur = up;
  }
  return [{ label: homeLabel[page.lang], path: home }, ...out];
}
