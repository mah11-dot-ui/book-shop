import Link from "next/link";

const quickLinks = [
  { href: "/books", label: "All Books" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Support" },
];

export default function SiteFooter() {
  return (
    <footer className="px-5 pb-8 pt-6 md:px-10 md:pb-10">
      <div className="mx-auto grid w-full max-w-6xl gap-6 rounded-3xl border border-white/60 bg-slate-950 p-6 text-slate-100 shadow-soft md:grid-cols-[1.4fr_1fr_1fr] md:p-8">
        <div>
          <p className="text-sm font-extrabold tracking-[0.16em] text-slate-200">BOOK NEST</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
            A modern online bookshop built for readers who want quality books, smooth shopping,
            and reliable delivery.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.1em] text-slate-200">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-300">
            {quickLinks.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.1em] text-slate-200">Contact</p>
          <div className="mt-3 space-y-2 text-sm text-slate-300">
            <p>support@booknest.com</p>
            <p>+880 1XXX-XXXXXX</p>
            <p>Open: Sat - Thu, 10AM - 9PM</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
