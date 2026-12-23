import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
/** AI search crawlers are covered by "*": being quoted in AI answers is a goal of this site. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }], sitemap: `${site.url}/sitemap.xml` };
}
