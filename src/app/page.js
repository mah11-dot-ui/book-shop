import Link from "next/link";
import { books, faqs, testimonials } from "@/lib/shop-data";

const stats = [
  { value: "10k+", label: "Happy Readers" },
  { value: "850+", label: "Books in Stock" },
  { value: "24hr", label: "Dhaka Delivery" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
        <section className="surface fade-in relative overflow-hidden p-6 md:p-10">
          <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-amber-300/35 blur-2xl" />
          <div className="absolute -bottom-20 left-1/2 h-48 w-48 rounded-full bg-sky-300/30 blur-3xl" />

          <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="mb-4 inline-flex rounded-full bg-[#14213d] px-4 py-1 text-xs font-bold tracking-[0.15em] text-white">
                TRUSTED ONLINE BOOKSHOP
              </p>
              <h1 className="section-title">
                Buy books you will actually <span className="text-amber-500">finish reading</span>
              </h1>
              <p className="subtitle mt-4 max-w-xl">
                Book Nest combines handpicked titles, fair prices, and fast delivery. Discover
                books by mood, category, and popularity instead of endless clutter.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/books"
                  className="rounded-full bg-[#14213d] px-6 py-3 text-sm font-bold text-white hover:-translate-y-0.5 hover:bg-slate-800"
                >
                  Start Shopping
                </Link>
                <Link
                  href="/categories"
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:-translate-y-0.5 hover:border-slate-500"
                >
                  Explore Categories
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/80 bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white shadow-2xl">
              <p className="text-xs tracking-[0.18em] text-slate-300">THIS WEEK&apos;S OFFER</p>
              <h2 className="mt-2 text-3xl font-bold">Buy 2, Get 1 Free</h2>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                Fiction, Self Growth, and Memoir collections are included. Add 3 eligible books
                to cart and the lowest-priced one becomes free.
              </p>
              <Link
                href="/books"
                className="mt-6 inline-block rounded-full bg-amber-400 px-5 py-2 text-sm font-bold text-slate-900 hover:bg-amber-300"
              >
                Claim Offer
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <article key={item.label} className="surface p-5 text-center">
              <p className="text-3xl font-extrabold text-slate-900">{item.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{item.label}</p>
            </article>
          ))}
        </section>

        <section className="surface p-6 md:p-7">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <h2 className="section-title">Popular Picks</h2>
            <Link
              href="/books"
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
            >
              View All Books
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.slice(0, 6).map((book) => (
              <article
                key={book.title}
                className="rounded-3xl border border-white/60 bg-white p-5 shadow-[0_8px_28px_rgba(20,33,61,0.08)]"
              >
                <p className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700">
                  {book.badge}
                </p>
                <h3 className="mt-3 text-2xl leading-8 font-bold text-slate-900">{book.title}</h3>
                <p className="mt-1 text-sm font-medium text-slate-700">by {book.author}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{book.blurb}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-extrabold text-slate-900">{book.price}</p>
                    <p className="text-xs font-medium text-amber-700">{book.rating} stars</p>
                  </div>
                  <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 hover:text-slate-950">
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <article className="surface p-7">
            <p className="text-xs font-bold tracking-[0.15em] text-slate-500">READER REVIEWS</p>
            <h2 className="section-title mt-2">What readers say</h2>
            <div className="mt-5 space-y-4">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm leading-7 text-slate-600">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    {item.name} - {item.role}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="surface p-7">
            <p className="text-xs font-bold tracking-[0.15em] text-slate-500">FAQ</p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">Need help?</h3>
            <div className="mt-4 space-y-3">
              {faqs.map((item) => (
                <div key={item.question} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="text-sm font-bold text-slate-900">{item.question}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.answer}</p>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Contact Support
            </Link>
          </article>
        </section>
      </div>
    </main>
  );
}
