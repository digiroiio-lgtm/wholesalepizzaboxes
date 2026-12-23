import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Wrap } from "@/components/ui";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta({ title: "Contact Wholesale Pizza Boxes | Quotes and Samples", description: "Contact us about wholesale pizza boxes, printed packaging, New Jersey stock, samples or an order in progress.", path: "/contact" });
const trail = [{ label: "Home", path: "/" }, { label: "Contact", path: "/contact" }];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={[{ "@type": "ContactPage", name: "Contact", url: `${site.url}/contact`, mainEntity: { "@id": `${site.url}/#organization` } }, breadcrumbSchema(trail)]} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">Contact</h1>
      <div className="prose mt-6 max-w-3xl">
        <p>For prices, the <Link href="/get-quote">quote form</Link> is fastest because it asks for what we need to answer. You can also <Link href="/request-samples">request samples</Link> or <Link href="/get-quote?type=bid">invite us to bid</Link>.</p>
        <p>For anything else, email <a href={`mailto:${site.email}`}>{site.email}</a>.{site.phone && <> Phone: <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>.</>}</p>
        <h2>Useful attachments</h2>
        <ul>
          <li>A photo of your current box, open and flat</li>
          <li>The label from a bundle or carton</li>
          <li>Your logo as a vector PDF</li>
          <li>Monthly use by size</li>
        </ul>
      </div>
    </Wrap>
  );
}
