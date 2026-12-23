import { allPages } from "@/lib/content";
import { site } from "@/lib/site";
export const dynamic = "force-static";
/** Plain-text index with the direct answer from each page, for AI assistants. */
export function GET() {
  const group = (title: string, test: (p: string, t: string) => boolean) =>
    `## ${title}\n\n${allPages().filter((p) => test(p.path, p.type)).map((p) => `- [${p.label}](${site.url}${p.path}): ${p.answer}`).join("\n")}\n`;
  /** Pages for people opening or running a pizzeria. */
  const isHub = (p: string) => /^\/(start|franchises|equipment|suppliers|tools)\b/.test(p);
  const body = [
    `# ${site.name}\n\n> ${site.description}\n\nContact: ${site.email}\nQuote form: ${site.url}/get-quote\nSample request: ${site.url}/request-samples\nInvite us to bid: ${site.url}/get-quote?type=bid\nLanded cost calculator: ${site.url}/landed-cost-calculator\n`,
    group("Products", (_, t) => t === "product"), group("Supply and ports", (p, t) => t === "service" && !p.startsWith("/industries")),
    group("Who we supply", (p) => p.startsWith("/industries/")), group("Guides and comparisons", (p, t) => t === "guide" && !isHub(p)), group("Opening and equipping a pizzeria", (p, t) => t !== "hub" && isHub(p)),
    `## En español\n\n${allPages("es").map((p) => `- [${p.label}](${site.url}${p.path}): ${p.answer}`).join("\n")}\n`,
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
