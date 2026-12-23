import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return routes().map((r) => ({ url: site.url + (r.path === "/" ? "" : r.path), lastModified: r.updated }));
}
