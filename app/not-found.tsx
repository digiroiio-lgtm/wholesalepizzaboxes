import Link from "next/link";
import { Wrap } from "@/components/ui";
export default function NotFound() {
  return (
    <Wrap className="py-20">
      <h1 className="text-4xl font-extrabold">This page does not exist</h1>
      <p className="mt-4 text-lg text-soft">It may have moved. Start with <Link className="link" href="/pizza-boxes">pizza boxes</Link>, <Link className="link" href="/guides">guides</Link> or <Link className="link" href="/get-quote">a quote request</Link>.</p>
    </Wrap>
  );
}
