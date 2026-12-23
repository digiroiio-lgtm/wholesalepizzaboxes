import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { H2, PageHero, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { aboutUs, meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/contact");
export const metadata = meta(page);
const trail = [{ label: "Home", path: "/" }, { label: page.label, path: page.path }];

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "ContactPage", trail, about: aboutUs })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lead={<>For prices, the <Link href="/get-quote" className="link">quote form</Link> is fastest because it asks for what we need to answer. You can also <Link href="/request-samples" className="link">request samples</Link> or <Link href="/get-quote?type=bid" className="link">invite us to bid</Link>.</>} />
      <Wrap className="py-12">
      <div className="prose max-w-3xl">
        <p>For anything else, email <a href={`mailto:${site.email}`}>{site.email}</a>.{site.phone && <> Phone: <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>.</>}</p>
        <H2 icon="clipboard-list">Which form to use</H2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Which form to use">
          <table>
            <thead><tr><th scope="col">You need</th><th scope="col">Go to</th><th scope="col">Have ready</th></tr></thead>
            <tbody>
              <tr><th scope="row">A landed price</th><td><Link href="/get-quote">Quote form</Link></td><td>Sizes, monthly quantity, port or ZIP code</td></tr>
              <tr><th scope="row">Boxes to test</th><td><Link href="/request-samples">Sample request</Link></td><td>Sizes, board type, delivery address</td></tr>
              <tr><th scope="row">A bid for your RFP</th><td><Link href="/get-quote?type=bid">Bid invitation</Link></td><td>Due date, contract length, documents</td></tr>
              <tr><th scope="row">A quick estimate</th><td><Link href="/landed-cost-calculator">Landed cost calculator</Link></td><td>Box size and an origin</td></tr>
              <tr><th scope="row">A general answer</th><td><Link href="/faq">Buyer questions</Link></td><td>Nothing</td></tr>
            </tbody>
          </table>
        </div>
        <H2 icon="image">Useful attachments</H2>
        <ul>
          <li>A photo of your current box, open and flat</li>
          <li>The label from a bundle or carton</li>
          <li>Your logo as a vector PDF</li>
          <li>Monthly use by size</li>
        </ul>
        <p>If an order is in progress, put the order number or container number in the subject line. For what we do and how we work, see <Link href="/about">about us</Link>.</p>
      </div>
      </Wrap>
    </>
  );
}
