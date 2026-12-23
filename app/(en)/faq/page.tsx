import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqIndex, QuoteBand, Wrap } from "@/components/ui";
import { allPages } from "@/lib/content";
import { staticPage } from "@/lib/pages";
import { meta, pageGraph } from "@/lib/seo";

const page = staticPage("/faq");
export const metadata = meta(page);
const trail = [{ label: "Home", path: "/" }, { label: page.label, path: page.path }];
const groups: [string, string[]][] = [
  ["Ordering and price", ["/pizza-boxes", "/guides/where-to-buy-pizza-boxes", "/guides/wholesale-pizza-box-buying-guide", "/guides/pizza-box-cost", "/new-jersey-stock-program", "/backup-pizza-box-supplier", "/supply-program", "/pizza-box-vendor", "/guides/pizza-box-rfp-template"]],
  ["Sizes and board", ["/sizes", "/corrugated-pizza-boxes", "/guides/b-flute-vs-e-flute", "/guides/pizza-chain-packaging-spec"]],
  ["Printing", ["/custom-printed-pizza-boxes", "/guides/custom-printing-guide", "/private-label-pizza-boxes"]],
  ["Food safety and recycling", ["/guides/food-safety-fda-pfas", "/grease-resistant-pizza-boxes", "/guides/pizza-box-recycling"]],
  ["Group orders", ["/guides/how-many-pizzas-per-person"]],
  ["Import, freight and ports", ["/guides/pizza-box-antidumping-case", "/guides/importing-pizza-boxes-to-the-us", "/sourcing/turkey", "/sourcing/europe", "/ports", "/guides/demurrage-and-detention"]],
  ["Produce, plant and shipping boxes", ["/produce-boxes", "/seedling-boxes", "/rsc-boxes", "/wholesale-paper"]],
];

// Full answers and FAQPage markup live on the topic pages. This page is the index, so nothing is published twice.
export default function Page() {
  const pages = allPages();
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "CollectionPage", trail })} />
      <Wrap className="py-8 md:py-12">
        <Breadcrumbs items={trail} />
        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">{page.h1}</h1>
        <p className="mt-4 max-w-3xl text-lg text-soft">Short answers for wholesale buyers. Open a question for the full answer and the details around it. Something missing? <Link href="/contact" className="link">Contact us</Link>.</p>
        {groups.map(([title, paths]) => {
          const items = paths.map((p) => pages.find((x) => x.path === p)!);
          return (
            <section key={title} className="mt-12">
              <h2 className="mb-4 text-2xl font-extrabold">{title}</h2>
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
