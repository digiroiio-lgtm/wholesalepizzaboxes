import Link from "next/link";
import { QuoteForm } from "@/components/QuoteForm";
import { Breadcrumbs, FaqList, Wrap } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { staticPage } from "@/lib/pages";
import { meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/get-quote");
export const metadata = meta(page);
const trail = [{ label: "Home", path: "/" }, { label: page.label, path: page.path }];
const faqs = [
  { q: "What do I need for a pizza box quote?", a: "Box size and depth, monthly or yearly quantity, plain or printed, and your US port or ZIP code. If you do not know the board, send a photo of your current box, open and flat, with the label from a bundle." },
  { q: "Is the quoted price delivered to my door?", a: "You choose. We can quote to a US port, to your door as a full container, or by the pallet from New Jersey stock. Goods, freight and duty stay on separate lines, so the offers can be compared." },
  { q: "What if my volume is too small for a container?", a: "We say so. Ask about pallets from New Jersey stock, or buy from a local distributor if you use one or two thousand boxes a month. That is usually the better deal at that volume." },
];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={pageGraph(page, { trail, faqs })} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">{page.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg text-soft">Sizes, quantity and destination are enough to start. You can add samples or invite us to an annual bid in the same form.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.8fr_1fr]">
        <QuoteForm email={site.email} />
        <aside className="self-start border-t-4 border-kraft pt-5">
          <h2 className="text-xl font-bold">What happens next</h2>
          <ol className="mt-3 list-decimal space-y-3 pl-5 text-soft">
            <li>We check whether import suits your volume, and tell you if it does not.</li>
            <li>We confirm the box specification with you.</li>
            <li>You receive a price that shows goods, freight and duty as separate lines.</li>
            <li>You test samples before any order.</li>
          </ol>
        </aside>
      </div>
      <section className="mt-16">
        <h2 className="mb-5 text-3xl font-extrabold">Before you send it</h2>
        <FaqList faqs={faqs} />
        <p className="mt-5 text-soft">Not ready to ask? Try the <Link className="link" href="/landed-cost-calculator">landed cost calculator</Link> or read <Link className="link" href="/guides/pizza-box-cost">what a pizza box costs wholesale</Link>.</p>
      </section>
    </Wrap>
  );
}
