import Link from "next/link";

export const metadata = {
  title: "About | Book Nest",
};

export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <section className="surface p-7">
          <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">About Book Nest</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
            Book Nest started with one simple idea: readers should spend less time hunting books
            and more time reading them. We curate practical, meaningful titles and deliver them
            quickly with consistent packaging quality.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">
            Our team reviews demand trends weekly, updates featured shelves, and keeps inventory
            transparent so customers can make confident choices.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/books" className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white">
              View Books
            </Link>
            <Link href="/contact" className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700">
              Contact Us
            </Link>
          </div>
        </section>

        <section className="surface p-7">
          <h2 className="text-2xl font-bold text-slate-900">Why readers choose us</h2>
          <div className="mt-4 space-y-3">
            {[
              "Curated book lists updated every week",
              "Fast support over email and phone",
              "Reliable delivery timeline with tracking updates",
              "Simple return for damaged items",
            ].map((point) => (
              <p key={point} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                {point}
              </p>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-slate-900 p-4 text-sm text-slate-200">
            Mission: help more people build a daily reading habit with the right books.
          </div>
        </section>
      </div>
    </main>
  );
}
