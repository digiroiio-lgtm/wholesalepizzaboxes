import type { Metadata } from "next";
import { locales, type Lang } from "./i18n";
import type { Faq, Page } from "./content";
import type { PageInfo } from "./pages";
import { hreflang } from "./routes";
import { site } from "./site";
import { slugify } from "./text";

export const abs = (p: string) => (p === "/" ? site.url : site.url + p);
export const ogImage = (path: string) => `/og${path === "/" ? "/home" : path}.png`;
const ORG = { "@id": `${site.url}/#organization` };
const WEBSITE = { "@id": `${site.url}/#website` };
const US = { "@type": "Country", name: "United States" };

/** All head tags of a page, from its one entry in lib/pages.ts or content/. */
export function meta(page: PageInfo, type: "website" | "article" = "website"): Metadata {
  const { title, description, path, lang } = page;
  const alternates = hreflang(path);
  const image = { url: ogImage(path), width: 1200, height: 630, alt: page.h1 };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path), languages: Object.fromEntries(Object.entries(alternates).map(([l, p]) => [l, abs(p)])) },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      title, description, url: abs(path), siteName: site.name, locale: locales[lang].og, images: [image],
      alternateLocale: Object.values(locales).filter((l) => l.og !== locales[lang].og && alternates[l.hreflang]).map((l) => l.og),
      ...(type === "article" ? { type, publishedTime: page.published, modifiedTime: page.updated } : { type }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const orgSchema = {
  "@type": "Organization", ...ORG, name: site.name, url: site.url, email: site.email,
  logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
  ...(site.phone ? { telephone: site.phone } : {}),
  description: site.description, areaServed: US,
  knowsAbout: ["Corrugated pizza boxes", "Flexographic printing", "Container import from Türkiye", "Food-contact paperboard"],
};
export const websiteSchema = { "@type": "WebSite", ...WEBSITE, url: site.url, name: site.name, inLanguage: Object.values(locales).map((l) => l.htmlLang), publisher: ORG };

type Trail = { label: string; path: string }[];
/** Structured data of one page: WebPage, breadcrumbs, FAQs and the main entity, linked by @id. */
export function pageGraph(page: PageInfo, { type = "WebPage", trail = [], faqs = [], main, about }: { type?: string; trail?: Trail; faqs?: Faq[]; main?: Record<string, unknown>; about?: object }) {
  const url = abs(page.path);
  const id = (s: string) => ({ "@id": `${url}#${s}` });
  return [
    {
      "@type": type, ...id("webpage"), url, name: page.title, headline: page.h1, description: page.description, inLanguage: locales[page.lang].htmlLang,
      isPartOf: WEBSITE, publisher: ORG, datePublished: page.published, dateModified: page.updated, primaryImageOfPage: { "@type": "ImageObject", url: site.url + ogImage(page.path), width: 1200, height: 630 },
      ...(trail.length > 1 ? { breadcrumb: id("breadcrumb") } : {}),
      ...(main ? { mainEntity: id("main") } : {}), ...(about ? { about } : {}),
      ...(page.translationOf ? { translationOfWork: { "@id": `${abs(page.translationOf)}#webpage` } } : {}),
    },
    ...(main ? [{ ...id("main"), ...main }] : []),
    ...(trail.length > 1 ? [{ "@type": "BreadcrumbList", ...id("breadcrumb"), itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.path) })) }] : []),
    ...(faqs.length ? [{ "@type": "FAQPage", ...id("faq"), inLanguage: locales[page.lang].htmlLang, isPartOf: id("webpage"), mainEntity: faqs.map((f) => ({ "@type": "Question", url: `${url}#${slugify(f.q)}`, name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  ];
}
export const aboutUs = ORG;

export function contentGraph(page: Page, trail: Trail, children: Page[]) {
  const image = site.url + ogImage(page.path);
  const lang = (l: Lang) => locales[l].htmlLang;
  if (page.type === "guide")
    return pageGraph(page, { trail, faqs: page.faqs, main: {
      "@type": "Article", headline: page.h1, description: page.description, abstract: page.answer, inLanguage: lang(page.lang), datePublished: page.published, dateModified: page.updated,
      author: ORG, publisher: ORG, image, mainEntityOfPage: abs(page.path), ...(page.sources.length ? { citation: page.sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })) } : {}) } });
  if (page.type === "hub")
    return pageGraph(page, { type: "CollectionPage", trail, faqs: page.faqs, main: { "@type": "ItemList", numberOfItems: children.length, itemListElement: children.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, url: abs(c.path) })) } });
  if (page.type === "tool")
    return pageGraph(page, { trail, faqs: page.faqs, main: { "@type": "WebApplication", name: page.h1, url: abs(page.path), description: page.description, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: ORG } });
  if (page.type === "product" || page.type === "service")
    // Supply is quoted per program, so this is a Service. Product markup needs a real price or review to be valid.
    return pageGraph(page, { trail, faqs: page.faqs, main: { "@type": "Service", name: page.h1, description: page.answer, serviceType: page.label, url: abs(page.path), image, provider: ORG, areaServed: US, audience: { "@type": "BusinessAudience", name: "Pizza chains, distributors and importers" } } });
  return pageGraph(page, { trail, faqs: page.faqs });
}
