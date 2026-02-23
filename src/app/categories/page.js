import Link from "next/link";
import { categories } from "@/lib/shop-data";

export const metadata = {
  title: "Categories | Book Nest",
};

export default function CategoriesPage() {
  return (
    <main className="page-shell">
      <div className="mx-auto w-full max-w-6xl">
        <div className="surface mb-5 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">Book Categories</h1>
            <p className="subtitle mt-1">Start with a category and quickly find your next read.</p>
          </div>
          <Link href="/books" className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
            Browse Books
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => (
            <article key={item.name} className="surface p-5">
              <h2 className="text-2xl font-bold text-slate-900">{item.name}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold tracking-[0.08em] text-slate-700">
                {item.highlight}
              </p>
              <p className="mt-4 text-sm font-semibold text-amber-600">{item.count}+ books available</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
