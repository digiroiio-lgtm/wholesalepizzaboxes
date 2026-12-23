import Link from "next/link";
import { nav, site } from "@/lib/site";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="text-lg font-extrabold leading-none tracking-tight text-blue">{site.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-3.5 whitespace-nowrap text-sm font-medium lg:flex xl:gap-5 xl:text-[.95rem]">
          {nav.map((l) => <Link key={l.href} href={l.href} className="hover:text-blue hover:underline">{l.label}</Link>)}
          <Link href="/get-quote" className="btn btn-red !min-h-10 !px-4">Get a quote</Link>
        </nav>
        <MobileNav links={[...nav, { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }]} />
      </div>
    </header>
  );
}
