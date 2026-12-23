import { ImageResponse } from "next/og";
import { findRoute, routes } from "@/lib/routes";
import { ogImage } from "@/lib/seo";

/** Share image of each page with its own headline, e.g. /og/sizes/16-inch.png. Built once, at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => routes().map((r) => ({ slug: ogImage(r.path).split("/").slice(2) }));

export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const path = "/" + (await params).slug.join("/").replace(/\.png$/, "");
  const page = findRoute(path === "/home" ? "/" : path)!;
  const es = page.lang === "es";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#d7b48a", color: "#0f2550", padding: 72 }}>
      <div style={{ display: "flex", fontSize: 30 }}>Wholesale Pizza Boxes</div>
      <div style={{ display: "flex", fontSize: page.h1.length > 55 ? 66 : 84, lineHeight: 1.08, maxWidth: 1040 }}>{page.h1}</div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, borderTop: "4px dashed #0f2550", paddingTop: 28 }}>
        <span>{es ? "Hechas en Europa y Turquía" : "Made in Europe and Türkiye"}</span><span>wholesalepizzaboxes.com</span>
      </div>
    </div>, { width: 1200, height: 630 });
}
