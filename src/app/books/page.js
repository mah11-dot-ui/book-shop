import Link from "next/link";
import { books } from "@/lib/shop-data";

export const metadata = {
  title: "Books | Book Nest",
};

export default function BooksPage() {
  return (
    <main className="page-shell">
      <div className="mx-auto w-full max-w-6xl">
        <div className="surface mb-5 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">All Books</h1>
            <p className="subtitle mt-1">Handpicked books across productivity, fiction, memoir, and more.</p>
          </div>
          <Link href="/" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
            Back Home
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article key={book.title} className="surface p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold tracking-[0.13em] text-slate-700">{book.category}</p>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                  {book.badge}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">{book.title}</h2>
              <p className="mt-1 text-sm text-slate-600">by {book.author}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{book.blurb}</p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-lg font-extrabold text-slate-900">{book.price}</p>
                <p className="text-sm font-semibold text-amber-600">
                  {book.rating} stars • {book.format}
                </p>
              </div>
              <button className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
