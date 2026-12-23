import Link from "next/link";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Breadcrumbs, FaqList, Wrap } from "@/components/ui";
import { breadcrumbSchema, faqSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

const description = "Request pizza box samples for your kitchen, buying team or RFP. Choose sizes, board and print, and tell us where to send them.";
export const metadata = meta({ title: "Request Pizza Box Samples | Wholesale and RFP Buyers", description, path: "/request-samples" });
const trail = [{ label: "Home", path: "/" }, { label: "Request samples", path: "/request-samples" }];
const faqs = [
  { q: "Are pizza box samples free?", a: "It depends on the sample. Existing plain boxes cost little to send, while a box made to your size or artwork needs setup work. We confirm any product or courier cost before we send anything." },
  { q: "Which pizza box samples should I ask for?", a: "Your two best-selling sizes, in the board you use now and one alternative. B-flute next to E-flute is the most useful comparison, because it affects strength, heat and how many boxes fit in a container." },
  { q: "Can I get a sample with my logo?", a: "Usually in two steps. First you approve the board and size with an existing sample. Then we discuss a printed pre-production sample made from your artwork." },
  { q: "How many samples do I need for a kitchen test?", a: "Ask for enough to fold, fill and deliver, not just one to look at. Ten to twenty boxes of each size let several people test folding time, stacking and a full delivery run." },
];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={[{ "@type": "WebPage", name: "Request pizza box samples", description, url: `${site.url}/request-samples`, inLanguage: "en-US" }, breadcrumbSchema(trail), faqSchema(faqs)]} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">Request pizza box samples</h1>
      <p className="mt-4 max-w-2xl text-lg text-soft">For chains, wholesalers and distributors comparing a new vendor. Choose the sizes and types you want to test. You can ask for a price or a bid in the same form.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.8fr_1fr]">
        <Suspense><QuoteForm email={site.email} start="samples" /></Suspense>
        <aside className="space-y-8 self-start border-t-4 border-kraft pt-5">
          <div>
            <h2 className="text-xl font-bold">What happens next</h2>
            <ol className="mt-3 list-decimal space-y-3 pl-5 text-soft">
              <li>We check your request against what we can supply.</li>
              <li>We confirm the samples, any cost and a shipping date by email.</li>
              <li>Each sample is labeled with size, flute, board and country of manufacture.</li>
              <li>You test, then tell us what to change or quote.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-xl font-bold">Test them like this</h2>
            <ul className="mt-3 list-disc space-y-3 pl-5 text-soft">
              <li>Time ten folds with your own staff.</li>
              <li>Load a hot pizza and stack three boxes.</li>
              <li>Wait for your longest delivery time.</li>
              <li>Check the lid, the base and the grease marks.</li>
              <li>Keep one unused box as the reference.</li>
            </ul>
            <p className="mt-4"><Link href="/guides/pizza-chain-packaging-spec" className="link">Full test and specification</Link></p>
          </div>
          <div>
            <h2 className="text-xl font-bold">Running a tender?</h2>
            <p className="mt-2 text-soft">Order samples before the bid closes, so every vendor is judged on a real box.</p>
            <p className="mt-3"><Link href="/guides/pizza-box-rfp-template" className="link">Free RFP template</Link></p>
          </div>
        </aside>
      </div>
      <h2 className="mb-5 mt-16 text-3xl font-extrabold">Common questions about samples</h2>
      <FaqList faqs={faqs} />
    </Wrap>
  );
}
