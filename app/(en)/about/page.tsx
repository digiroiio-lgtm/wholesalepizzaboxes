import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { H2, PageHero, QuoteBand, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { aboutUs, meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/about");
export const metadata = meta(page);
const trail = [{ label: "Home", path: "/" }, { label: page.label, path: page.path }];

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "AboutPage", trail, about: aboutUs })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lead="We supply corrugated packaging made in Türkiye and Europe to buyers in the United States. Pizza boxes are the core. Produce, plant and shipping boxes, and paper, come from the same industry and often share a container." />
      <Wrap className="py-12">
      <div className="prose max-w-3xl">
        <H2 icon="clipboard-list">What we do</H2>
        <p>We turn your requirement into one written specification, match it with a plant that makes that kind of box, and quote it to a US port or your door. We follow samples, production, loading and arrival.</p>
        <H2 icon="message-circle">What we tell buyers plainly</H2>
        <ul>
          <li>If a domestic supplier is the better choice for your volume, we say so.</li>
          <li>Goods, freight and duty appear as separate lines in our quotes.</li>
          <li>We name the country of origin.</li>
          <li>Compliance documents must match the plant and the board you are buying.</li>
        </ul>
        <Photo name="forklift" sizes="(min-width: 1024px) 768px, 92vw" className="photo-wide" />
        <H2 icon="factory">Where the boxes come from</H2>
        <p>Our plants are in <Link href="/sourcing/europe">the European Union</Link> and <Link href="/sourcing/turkey">Türkiye</Link>. Origin decides duty, and an <Link href="/guides/pizza-box-antidumping-case">open US trade case</Link> covers boxes from Türkiye, so we suggest an EU origin for new pizza box programs.</p>
        <H2 icon="truck">How boxes reach you</H2>
        <p>Large buyers take full containers through <Link href="/ports">New York/New Jersey, Florida or Savannah</Link>. Buyers with less space call off pallets from a partner warehouse under the <Link href="/new-jersey-stock-program">New Jersey stock program</Link>. We also hold reserves for companies that keep another main vendor.</p>
        <H2 icon="search" id="how-our-guides-are-written">How our guides are written</H2>
        <p>Figures for tariffs, freight, demurrage and rent carry a date and link to their source. Estimates, such as boxes per container, are marked as estimates, with the method explained. If you find an error, write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will correct it.</p>
        <H2 icon="image">About the photos</H2>
        <p>The photos on this site are stock images. They show the kind of place and product we write about, not our own plants, warehouse or staff. To see the box itself, <Link href="/request-samples">request samples</Link>.</p>
      </div>
      </Wrap>
      <QuoteBand />
    </>
  );
}
