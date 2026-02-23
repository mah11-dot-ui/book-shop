"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="px-5 pt-6 md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 shadow-soft backdrop-blur">
        <Link href="/" className="text-sm font-extrabold tracking-[0.16em] text-slate-800">
          BOOK NEST
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full border px-3 py-1.5 transition ${
                  active
                    ? "border-slate-800 bg-slate-900 text-white"
                    : "border-slate-200 bg-white hover:border-slate-400"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
