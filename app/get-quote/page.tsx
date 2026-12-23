import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { Breadcrumbs, Wrap } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta({ title: "Request a Wholesale Pizza Box Quote | Landed US Price", description: "Send your box sizes, monthly quantity and US port or ZIP code to get a wholesale price with freight and duty shown separately.", path: "/get-quote" });
const trail = [{ label: "Home", path: "/" }, { label: "Request a quote", path: "/get-quote" }];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={[breadcrumbSchema(trail)]} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">Request a quote</h1>
      <p className="mt-4 max-w-2xl text-lg text-soft">Sizes, quantity and destination are enough to start. You can add samples or invite us to an annual bid in the same form.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.8fr_1fr]">
        <Suspense><QuoteForm email={site.email} /></Suspense>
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
    </Wrap>
  );
}
