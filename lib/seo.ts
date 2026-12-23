import type { Metadata } from "next";
import { site } from "./site";
import type { Faq, Page } from "./content";

const abs = (p: string) => (p === "/" ? site.url : site.url + p);
const ORG = { "@id": `${site.url}/#organization` };

export function meta({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path) },
    openGraph: { title, description, url: abs(path), siteName: site.name, locale: "en_US", type, images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export const orgSchema = {
  "@type": "Organization", ...ORG, name: site.name, url: site.url, email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  description: site.description, areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: ["Corrugated pizza boxes", "Flexographic printing", "Container import from Türkiye", "Food-contact paperboard"],
};
export const websiteSchema = { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en-US", publisher: ORG };

export const breadcrumbSchema = (items: { label: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.path) })),
});
export const faqSchema = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function pageSchema(page: Page, trail: { label: string; path: string }[], children: Page[]) {
  const url = abs(page.path);
  const base = { url, name: page.h1, description: page.description, inLanguage: "en-US" };
  const main =
    page.type === "guide"
      ? { "@type": "Article", "@id": `${url}#article`, headline: page.h1, description: page.description, datePublished: page.published, dateModified: page.updated,
          author: ORG, publisher: ORG, mainEntityOfPage: url, image: `${site.url}/opengraph-image`,
          ...(page.sources.length ? { citation: page.sources.map((s) => s.url) } : {}) }
      : page.type === "hub"
        ? { "@type": "CollectionPage", ...base, mainEntity: { "@type": "ItemList", itemListElement: children.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, url: abs(c.path) })) } }
        : page.type === "product" || page.type === "service"
          // Supply is quoted per program, so this is a Service. Product markup needs a real price or review to be valid.
          ? { "@type": "Service", "@id": `${url}#service`, ...base, serviceType: page.label, provider: ORG, areaServed: { "@type": "Country", name: "United States" }, audience: { "@type": "BusinessAudience", name: "Pizza chains, distributors and importers" } }
          : { "@type": "WebPage", ...base };
  return [main, breadcrumbSchema(trail), ...(page.faqs.length ? [faqSchema(page.faqs)] : [])];
}
