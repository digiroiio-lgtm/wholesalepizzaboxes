import type { MetadataRoute } from "next";
import { hreflang, routes } from "@/lib/routes";
import { abs } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return routes().map((r) => ({
    url: abs(r.path), lastModified: r.updated,
    alternates: { languages: Object.fromEntries(Object.entries(hreflang(r.path)).map(([l, p]) => [l, abs(p)])) },
  }));
}
