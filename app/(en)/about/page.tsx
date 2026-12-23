import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { aboutUs, meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/about");
export const metadata = meta(page);
const trail = [{ label: "Home", path: "/" }, { label: page.label, path: page.path }];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={pageGraph(page, { type: "AboutPage", trail, about: aboutUs })} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">{page.h1}</h1>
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
        <h2>Where the boxes come from</h2>
        <p>Our plants are in <Link href="/sourcing/europe">the European Union</Link> and <Link href="/sourcing/turkey">Türkiye</Link>. Origin decides duty, and an <Link href="/guides/pizza-box-antidumping-case">open US trade case</Link> covers boxes from Türkiye, so we suggest an EU origin for new pizza box programs.</p>
        <h2>How boxes reach you</h2>
        <p>Large buyers take full containers through <Link href="/ports">New York/New Jersey, Florida or Savannah</Link>. Buyers with less space call off pallets from a partner warehouse under the <Link href="/new-jersey-stock-program">New Jersey stock program</Link>. We also hold reserves for companies that keep another main vendor.</p>
        <h2 id="how-our-guides-are-written">How our guides are written</h2>
        <p>Figures for tariffs, freight, demurrage and rent carry a date and link to their source. Estimates, such as boxes per container, are marked as estimates, with the method explained. If you find an error, write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will correct it.</p>
        <p><Link href="/get-quote" className="btn btn-red !text-white !no-underline">Request a quote</Link></p>
      </div>
    </Wrap>
  );
}
