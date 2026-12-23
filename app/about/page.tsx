import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Wrap } from "@/components/ui";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta({ title: "About Wholesale Pizza Boxes | How We Source and Supply", description: "We connect US pizza chains and distributors with corrugated box makers in Türkiye and Europe, and publish how our prices and estimates are worked out.", path: "/about" });
const trail = [{ label: "Home", path: "/" }, { label: "About us", path: "/about" }];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={[{ "@type": "AboutPage", name: "About us", url: `${site.url}/about`, mainEntity: { "@id": `${site.url}/#organization` } }, breadcrumbSchema(trail)]} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">About us</h1>
      <div className="prose mt-6 max-w-3xl">
        <p>We supply corrugated packaging made in Türkiye and Europe to buyers in the United States. Pizza boxes are the core. Produce, plant and shipping boxes, and paper, come from the same industry and often share a container.</p>
        <h2>What we do</h2>
        <p>We turn your requirement into one written specification, match it with a plant that makes that kind of box, and quote it to a US port or your door. We follow samples, production, loading and arrival.</p>
        <h2>What we tell buyers plainly</h2>
        <ul>
          <li>If a domestic supplier is the better choice for your volume, we say so.</li>
          <li>Goods, freight and duty appear as separate lines in our quotes.</li>
          <li>We name the country of origin.</li>
          <li>Compliance documents must match the plant and the board you are buying.</li>
        </ul>
        <h2>How our guides are written</h2>
        <p>Figures for tariffs, freight, demurrage and rent carry a date and link to their source. Estimates, such as boxes per container, are marked as estimates, with the method explained. If you find an error, write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will correct it.</p>
        <p><Link href="/get-quote" className="btn btn-red !text-white !no-underline">Request a quote</Link></p>
      </div>
    </Wrap>
  );
}
