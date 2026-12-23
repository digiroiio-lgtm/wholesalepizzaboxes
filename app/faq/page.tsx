import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, QuoteBand, Wrap } from "@/components/ui";
import { allPages } from "@/lib/content";
import { breadcrumbSchema, meta } from "@/lib/seo";

export const metadata = meta({ title: "Pizza Box FAQ: Orders, Sizes, Import, Printing, Ports", description: "Answers for wholesale pizza box buyers on minimum orders, sizes, printing, food safety, US duty, freight, ports and storage.", path: "/faq" });
const trail = [{ label: "Home", path: "/" }, { label: "FAQ", path: "/faq" }];
const groups: [string, string[]][] = [
  ["Ordering and price", ["/pizza-boxes", "/guides/where-to-buy-pizza-boxes", "/guides/wholesale-pizza-box-buying-guide", "/guides/pizza-box-cost", "/new-jersey-stock-program", "/backup-pizza-box-supplier", "/supply-program", "/pizza-box-vendor", "/guides/pizza-box-rfp-template"]],
  ["Sizes and board", ["/sizes", "/corrugated-pizza-boxes", "/guides/b-flute-vs-e-flute", "/guides/pizza-chain-packaging-spec"]],
  ["Printing", ["/custom-printed-pizza-boxes", "/guides/custom-printing-guide", "/private-label-pizza-boxes"]],
  ["Food safety and recycling", ["/guides/food-safety-fda-pfas", "/grease-resistant-pizza-boxes", "/guides/pizza-box-recycling"]],
  ["Group orders", ["/guides/how-many-pizzas-per-person"]],
  ["Import, freight and ports", ["/guides/pizza-box-antidumping-case", "/guides/importing-pizza-boxes-to-the-us", "/sourcing/turkey", "/sourcing/europe", "/ports", "/guides/demurrage-and-detention"]],
  ["Produce, plant and shipping boxes", ["/produce-boxes", "/seedling-boxes", "/rsc-boxes", "/wholesale-paper"]],
];

// The FAQPage markup lives on each topic page; repeating it here would duplicate the same questions.
export default function Page() {
  const pages = allPages();
  return (
    <>
      <JsonLd graph={[breadcrumbSchema(trail)]} />
      <Wrap className="py-8 md:py-12">
        <Breadcrumbs items={trail} />
        <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">Frequently asked questions</h1>
        <p className="mt-4 max-w-3xl text-lg text-soft">Short answers for wholesale buyers. Each group links to the page with the detail.</p>
        {groups.map(([title, paths]) => {
          const items = paths.map((p) => pages.find((x) => x.path === p)!);
          return (
            <section key={title} className="mt-12">
              <h2 className="mb-4 text-2xl font-extrabold">{title}</h2>
              <FaqList faqs={items.flatMap((p) => p.faqs)} />
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">{items.map((p) => <Link key={p.path} href={p.path} className="link py-1">{p.label}</Link>)}</p>
            </section>
          );
        })}
      </Wrap>
      <QuoteBand />
    </>
  );
}
