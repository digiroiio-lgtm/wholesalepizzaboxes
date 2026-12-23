import Link from "next/link";
import { ContainerChart } from "@/components/ContainerChart";
import { Dieline } from "@/components/Dieline";
import { Icon, IconTile } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { FaqList, IconLinks, PageList, PhotoCards, QuoteBand, Wrap } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { getPage, type Page } from "@/lib/content";
import type { IconName } from "@/lib/icons";
import { staticPage } from "@/lib/pages";
import type { PhotoName } from "@/lib/photos";
import { aboutUs, meta, pageGraph } from "@/lib/seo";

const page = staticPage("/");
export const metadata = meta(page);

const faqs = [
  { q: "Where are the pizza boxes made?", a: "At corrugated plants in the European Union and Türkiye. The quote names the country of origin, because it decides US duty. For new pizza box programs we suggest an EU origin while the US antidumping case on Turkish boxes is open." },
  { q: "What is the minimum order?", a: "One full 40 ft container for direct import, which can mix sizes on the same board. Smaller buyers can ask for pallets through the New Jersey stock program." },
  { q: "Which US ports do you ship to?", a: "Mainly New York/New Jersey, Port Everglades and Miami, with Savannah and Jacksonville as options for the Southeast." },
  { q: "Can you act as a second supplier?", a: "Yes. We can approve your box now and hold a reserve in New Jersey, so you have stock when your main supplier is late." },
];
const pick = (...paths: string[]) => paths.map(getPage).filter((p): p is Page => !!p);
const facts: [IconName, string, string][] = [
  ["ruler", "8 to 20 inch boxes", "Mixed in one container"],
  ["palette", "Plain or your print", "Kraft, white or full color"],
  ["ship-cargo", "NY/NJ and Florida", "Direct container delivery"],
  ["warehouse", "New Jersey stock", "Pallets when you need them"],
];
const ways: { photo: PhotoName; title: string; text: string; href: string; cta: string }[] = [
  { photo: "port-aerial", title: "Direct container", text: "The lowest price per box. You plan ahead, receive a full container and use your own space.", href: "/ports", cta: "Compare US ports" },
  { photo: "carton-warehouse", title: "Pallets from New Jersey", text: "You pay more per box and wait for a truck, not a ship. We handle import, storage and release.", href: "/new-jersey-stock-program", cta: "How the stock program works" },
  { photo: "truck", title: "Backup supply", text: "Keep your current supplier. Hold a reserve with us for the week a delivery does not arrive.", href: "/backup-pizza-box-supplier", cta: "Set up a reserve" },
];

export default function Home() {
  return (
    <>
      <JsonLd graph={pageGraph(page, { faqs, about: aboutUs })} />
      <section className="bg-board">
        <Wrap className="grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.04] md:text-6xl">{page.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">Made in Europe and Türkiye for US chains and distributors. Landed at New York/New Jersey or Florida, or held in New Jersey and delivered by the pallet.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/get-quote" className="btn btn-red">Request a quote</Link>
              <Link href="/landed-cost-calculator" className="btn btn-line">Calculate landed cost</Link>
            </div>
          </div>
          <Photo name="kitchen-open-box" priority sizes="(min-width: 1024px) 540px, 92vw" />
        </Wrap>
      </section>

      <section className="border-b border-line">
        <Wrap>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 py-7 lg:grid-cols-4">
            {facts.map(([icon, title, text]) => (
              <li key={title} className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <IconTile name={icon} />
                <span><span className="block font-bold leading-snug">{title}</span><span className="text-sm text-soft">{text}</span></span>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <Wrap className="py-14 md:py-20">
        <h2 className="text-3xl font-extrabold md:text-4xl">Three ways to buy</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-7">
          {ways.map(({ photo, title, text, href, cta }) => (
            <div key={title}>
              <Photo name={photo} sizes="(min-width: 768px) 350px, 92vw" className="aspect-[3/2]" />
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{text}</p>
              <Link href={href} className="link mt-3 inline-block font-semibold">{cta}</Link>
            </div>
          ))}
        </div>
      </Wrap>

      <section className="border-t border-line">
        <Wrap className="py-14 md:py-20">
          <h2 className="mb-8 text-3xl font-extrabold md:text-4xl">Boxes we supply</h2>
          <PhotoCards pages={pick("/custom-printed-pizza-boxes", "/corrugated-pizza-boxes", "/kraft-pizza-boxes", "/white-pizza-boxes", "/produce-boxes", "/seedling-boxes")} />
          <p className="mt-9 leading-relaxed">Also: <Link href="/private-label-pizza-boxes" className="link">private label</Link>, <Link href="/rsc-boxes" className="link">shipping cartons</Link> and <Link href="/wholesale-paper" className="link">wholesale paper</Link>.</p>
        </Wrap>
      </section>

      <section className="bg-board">
        <Wrap className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">Your size, your print</h2>
            <p className="mt-4 leading-relaxed text-soft">Send your artwork or a box you use today. We match the size, board and print, then you approve a sample.</p>
            <p className="mt-4"><Link href="/guides/custom-printing-guide" className="link font-semibold">How to prepare artwork</Link></p>
          </div>
          <Dieline />
        </Wrap>
      </section>

      <Wrap className="grid items-center gap-8 py-14 md:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div>
          <h2 className="text-3xl font-extrabold md:text-4xl">What one container holds</h2>
          <p className="mt-4 leading-relaxed text-soft">The more boxes fit, the less freight each one carries. E-flute is thinner, so almost twice as many fit.</p>
          <p className="mt-4"><Link href="/sizes" className="link font-semibold">See every size from 8 to 20 inches</Link></p>
        </div>
        <ContainerChart />
      </Wrap>

      <section className="on-dark bg-night text-white">
        <Wrap className="grid gap-10 py-14 md:grid-cols-2 md:gap-14 md:py-20">
          <div>
            <Icon name="clipboard-list" size={34} className="mb-3 text-kraft" />
            <h2 className="text-3xl font-extrabold">Comparing vendors this year?</h2>
            <p className="mt-3 leading-relaxed text-white/80">Invite us to your annual bid as a main or alternate vendor. No RFP document yet? Start with our free Excel template.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pizza-box-vendor" className="btn btn-red">Add us to your bid</Link>
              <Link href="/guides/pizza-box-rfp-template" className="btn btn-line">Get the RFP template</Link>
            </div>
          </div>
          <div>
            <Icon name="package-open" size={34} className="mb-3 text-kraft" />
            <h2 className="text-3xl font-extrabold">Test the box first</h2>
            <p className="mt-3 leading-relaxed text-white/80">Choose sizes, board and print. Fold them, fill them and send them on a real delivery before you talk about volume.</p>
            <Link href="/request-samples" className="btn btn-line mt-6">Request samples</Link>
          </div>
        </Wrap>
      </section>

      <section className="bg-board">
        <Wrap className="grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">Europe, Türkiye or China?</h2>
            <p className="mt-4 leading-relaxed text-soft">Origin decides duty. Pizza boxes from Türkiye and China are also in a US antidumping case, with first decisions due from February 26, 2027.</p>
            <p className="mt-4"><Link href="/guides/pizza-box-antidumping-case" className="link font-semibold">What the case means for buyers</Link></p>
          </div>
          <div className="table-wrap !mt-0" tabIndex={0} role="region" aria-label="Origins compared">
            <table>
              <thead><tr><th scope="col">Made in</th><th scope="col">US duty today</th><th scope="col">Antidumping case</th><th scope="col">40 ft to New York</th></tr></thead>
              <tbody>
                <tr><th scope="row"><Link className="link" href="/sourcing/europe">Greece and Italy</Link></th><td>10%, with 15% proposed</td><td>Not included</td><td>about $2,500</td></tr>
                <tr><th scope="row"><Link className="link" href="/sourcing/turkey">Türkiye</Link></th><td>12.5%</td><td>Open</td><td>$2,721 to $3,472</td></tr>
                <tr><th scope="row">China</th><td>37.5%</td><td>Open</td><td>about $7,386</td></tr>
              </tbody>
            </table>
            <p className="border-t border-line px-4 py-3 text-sm text-soft">Public listings, USTR and Commerce notices as of December 23, 2026. <Link className="link" href="/guides/importing-pizza-boxes-to-the-us">Sources and details</Link></p>
          </div>
        </Wrap>
      </section>

      <Wrap className="py-14 md:py-20">
        <h2 className="mb-3 text-3xl font-extrabold md:text-4xl">Pizza box market watch</h2>
        <p className="mb-6 max-w-2xl leading-relaxed text-soft">US factory prices for corrugated boxes rose 15.3% in the year to November 2026. Follow prices, trade duties and the shows where buyers meet suppliers.</p>
        <PageList pages={pick("/guides/pizza-box-price-index", "/guides/pizza-box-antidumping-case", "/compare/turkey-vs-greece-pizza-boxes", "/guides/pizza-packaging-trade-shows-2027")} />
        <h2 className="mb-6 mt-16 text-3xl font-extrabold md:text-4xl">Guides for buyers</h2>
        <IconLinks pages={pick("/guides/where-to-buy-pizza-boxes", "/guides/pizza-chain-packaging-spec", "/guides/how-many-pizza-boxes-fit-in-a-container", "/guides/pizza-box-cost", "/guides/food-safety-fda-pfas", "/guides/history-of-the-pizza-box")} />
        <h2 className="mb-3 mt-16 text-3xl font-extrabold md:text-4xl">Opening or running a pizzeria?</h2>
        <p className="mb-6 max-w-2xl leading-relaxed text-soft">Plan the kitchen, compare equipment and count the boxes in our <Link href="/business-hub" className="link">pizza business hub</Link>.</p>
        <IconLinks pages={pick("/tools/pizzeria-planner", "/start/cost-to-open-a-pizza-shop", "/equipment/pizza-ovens")} />
        <h2 className="mb-6 mt-16 text-3xl font-extrabold md:text-4xl">Common questions</h2>
        <FaqList faqs={faqs} />
        <p className="mt-5"><Link href="/faq" className="link font-semibold">Read all questions</Link></p>
      </Wrap>
      <QuoteBand />
    </>
  );
}
