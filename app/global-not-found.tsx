import type { Metadata } from "next";
import Link from "next/link";
import { Document } from "@/components/Document";
import { Wrap } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Wholesale Pizza Boxes", description: "This page does not exist.", robots: { index: false, follow: true } };
export default function NotFound() {
  return (
    <Document lang="en">
      <Wrap className="py-20">
        <h1 className="text-4xl font-extrabold">This page does not exist</h1>
        <p className="mt-4 text-lg text-soft">It may have moved. Start with <Link className="link" href="/pizza-boxes">pizza boxes</Link>, <Link className="link" href="/guides">guides</Link> or <Link className="link" href="/get-quote">a quote request</Link>.</p>
        <p className="mt-4 text-lg text-soft" lang="es">Esta página no existe. <Link className="link" href="/es">Ir al inicio en español</Link>.</p>
      </Wrap>
    </Document>
  );
}
