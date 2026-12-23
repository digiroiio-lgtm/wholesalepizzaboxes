import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, Wrap } from "@/components/ui";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta({ title: "Privacy | Wholesale Pizza Boxes", description: "What personal information the quote form collects, why we use it, who processes it and how to have it deleted.", path: "/privacy" });
const trail = [{ label: "Home", path: "/" }, { label: "Privacy", path: "/privacy" }];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={[{ "@type": "WebPage", name: "Privacy", url: `${site.url}/privacy`, mainEntity: { "@id": `${site.url}/#organization` } }, breadcrumbSchema(trail)]} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">Privacy</h1>
      <div className="prose mt-6 max-w-3xl">
        <p>Last updated December 23, 2026.</p>
        <h2>What we collect</h2>
        <p>When you send the quote form we receive your name, company, email, phone number if you give it, and the details of your request. If you ask for samples, we also receive the delivery address.</p>
        <h2>Why we use it</h2>
        <p>We use it to answer you, prepare a quote and manage an order. We do not sell it.</p>
        <h2>Who processes it</h2>
        <p>Our hosting and email providers handle the data for us. We may share the product details with a manufacturer or freight company to get a price. We share your contact details with them only when an order needs it.</p>
        <h2>The calculator</h2>
        <p>The calculator runs in your browser. Its figures reach us only if you send them with the quote form.</p>
        <h2>Your choices</h2>
        <p>To see, correct or delete your information, email <a href={`mailto:${site.email}`}>{site.email}</a>, or use the <Link href="/contact">contact page</Link>.</p>
      </div>
    </Wrap>
  );
}
