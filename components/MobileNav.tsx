"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function MobileNav({ links }: { links: { label: string; href: string }[] }) {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  return (
    <div className="flex items-center gap-2 lg:hidden">
      <Link href="/get-quote" className="btn btn-red !min-h-11 !px-4 text-sm">Get a quote</Link>
      <button type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpenOn(open ? null : path)} className="min-h-11 px-2 font-semibold">
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-4 shadow-lg">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpenOn(null)} className="block border-b border-line py-3.5 font-semibold last:border-0">{l.label}</Link>)}
        </nav>
      )}
    </div>
  );
}
