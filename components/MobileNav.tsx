"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Item = { label: string; href: string };
export function MobileNav({ links, quote, words, children }: { links: Item[]; quote: Item; words: { main: string; menu: string; close: string }; children: React.ReactNode }) {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Link href={quote.href} className="btn btn-red !min-h-11 !px-4 text-sm">{quote.label}</Link>
      <button type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpenOn(open ? null : path)} className="min-h-11 px-2 font-semibold">
        {open ? words.close : words.menu}
      </button>
      {open && (
        <nav id="mobile-nav" aria-label={words.main} className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-4 shadow-lg">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpenOn(null)} className="block border-b border-line py-3.5 font-semibold">{l.label}</Link>)}
          {children}
        </nav>
      )}
    </div>
  );
}
