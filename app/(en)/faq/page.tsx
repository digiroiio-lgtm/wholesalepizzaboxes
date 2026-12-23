import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { IconTile } from "@/components/Icon";
import { FaqIndex, PageHero, QuoteBand, Wrap } from "@/components/ui";
import { allPages } from "@/lib/content";
import type { IconName } from "@/lib/icons";
import { staticPage } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { meta, pageGraph } from "@/lib/seo";

const page = staticPage("/faq");
export const metadata = meta(page);
const trail = [{ label: "Home", path: "/" }, { label: page.label, path: page.path }];
const groups: [string, IconName, string[]][] = [
  ["Ordering and price", "coins", ["/pizza-boxes", "/guides/where-to-buy-pizza-boxes", "/guides/wholesale-pizza-box-buying-guide", "/guides/pizza-box-cost", "/new-jersey-stock-program", "/backup-pizza-box-supplier", "/supply-program", "/pizza-box-vendor", "/guides/pizza-box-rfp-template"]],
  ["Sizes and board", "ruler", ["/sizes", "/corrugated-pizza-boxes", "/guides/b-flute-vs-e-flute", "/guides/pizza-chain-packaging-spec"]],
  ["Printing", "palette", ["/custom-printed-pizza-boxes", "/guides/custom-printing-guide", "/private-label-pizza-boxes"]],
  ["Food safety and recycling", "shield-check", ["/guides/food-safety-fda-pfas", "/grease-resistant-pizza-boxes", "/guides/pizza-box-recycling"]],
  ["Group orders", "users", ["/guides/how-many-pizzas-per-person"]],
  ["Import, freight and ports", "ship-cargo", ["/guides/pizza-box-antidumping-case", "/guides/importing-pizza-boxes-to-the-us", "/sourcing/turkey", "/sourcing/europe", "/ports", "/guides/demurrage-and-detention"]],
  ["Produce, plant and shipping boxes", "apple", ["/produce-boxes", "/seedling-boxes", "/rsc-boxes", "/wholesale-paper"]],
];

// Full answers and FAQPage markup live on the topic pages. This page is the index, so nothing is published twice.
export default function Page() {
  const pages = allPages();
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "CollectionPage", trail })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lead={<>Short answers for wholesale buyers. Open a question for the full answer and the details around it. Something missing? <Link href="/contact" className="link">Contact us</Link>.</>} />
      <Wrap className="pb-16">
        {groups.map(([title, icon, paths]) => {
          const items = paths.map((p) => pages.find((x) => x.path === p)!);
          return (
            <section key={title} className="mt-12">
              <h2 className="mb-5 flex items-center gap-3.5 text-2xl font-extrabold"><IconTile name={icon} />{title}</h2>
              <FaqIndex items={items.flatMap((p) => p.faqs.map((f) => ({ ...f, path: p.path })))} />
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">{items.map((p) => <Link key={p.path} href={p.path} className="link py-1">{p.label}</Link>)}</p>
            </section>
          );
        })}
      </Wrap>
      <QuoteBand />
    </>
  );
}
