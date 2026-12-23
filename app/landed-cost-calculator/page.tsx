import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, QuoteBand, Wrap } from "@/components/ui";
import { breadcrumbSchema, faqSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/landed-cost-calculator";
const description = "Estimate the landed cost per box from Türkiye, Greece, Italy, Egypt or China to five US ports, with freight, duty, fees and demurrage.";
export const metadata = meta({ title: "Landed Cost Calculator: Boxes to US Ports, Duty & Freight", description, path });

const trail = [{ label: "Home", path: "/" }, { label: "Landed cost calculator", path }];
const faqs = [
  { q: "Does the calculator include antidumping duty?", a: "No rate has been set yet. For pizza boxes from Türkiye and China the result shows a separate warning with the lowest rate alleged in the US case, so you can see the risk." },
  { q: "How is landed cost calculated?", a: "Landed cost is goods plus ocean freight, duty, customs fees, port charges and inland trucking. Divide the total by the number of boxes to get the landed cost per box." },
  { q: "Are the freight rates live?", a: "No. They are public listings from the date shown on the page. Rates change weekly and usually exclude terminal charges and surcharges, so replace them with your forwarder's quote before you decide." },
  { q: "How is demurrage worked out?", a: "We use one carrier's 2026 import tariff for every port so they can be compared: four free days, then a daily charge that rises in steps. New York/New Jersey starts at $370 a day and the other ports at $295." },
  { q: "Is duty charged on freight?", a: "US duty is normally charged on the price of the goods, without international freight and insurance when these are shown separately. The calculator applies duty to the FOB value." },
];

export default function Page() {
  return (
    <>
      <JsonLd graph={[
        { "@type": "WebApplication", name: "Landed cost calculator for corrugated boxes", url: site.url + path, description, applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${site.url}/#organization` } },
        breadcrumbSchema(trail), faqSchema(faqs)]} />
      <Wrap className="py-8 md:py-12">
        <Breadcrumbs items={trail} />
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] md:text-5xl">Landed cost calculator: which port brings your boxes in cheapest?</h1>
        <p className="mb-10 mt-4 max-w-3xl text-lg text-soft">Choose a box and an origin. The calculator adds freight, duty, fees and waiting time, then ranks five US ports by cost per box.</p>
        <Calculator />
        <section className="prose mt-14 max-w-3xl">
          <h2>What the estimate leaves out</h2>
          <ul>
            <li>Terminal handling and fuel surcharges that a carrier may add to the listed rate</li>
            <li>Trucking differences between ports, unless you change the figure</li>
            <li>Customs exams, detention on the empty container and insurance</li>
            <li>Tariff changes after the date shown</li>
            <li>Antidumping or countervailing duties that may follow the <Link href="/guides/pizza-box-antidumping-case">open case</Link> on pizza boxes from Türkiye, China and Malaysia</li>
          </ul>
          <p>Duty rates come from the USTR notice of July 28, 2026. The <Link href="/guides/importing-pizza-boxes-to-the-us">import guide</Link> explains them, and the <Link href="/guides/demurrage-and-detention">demurrage guide</Link> shows how waiting days add up.</p>
        </section>
        <section className="mt-14"><h2 className="mb-5 text-3xl font-extrabold">Common questions</h2><FaqList faqs={faqs} /></section>
      </Wrap>
      <QuoteBand title="Want a firm number?" />
    </>
  );
}
