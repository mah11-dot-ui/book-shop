export const metadata = {
  title: "Contact | Book Nest",
};

export default function ContactPage() {
  return (
    <main className="page-shell">
      <div className="mx-auto grid w-full max-w-5xl gap-4 md:grid-cols-[1fr_1fr]">
        <section className="surface p-7">
          <h1 className="text-3xl font-extrabold text-slate-900">Contact Us</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
            Have questions about books, delivery, or wholesale orders? Send us a message and we will get
            back to you soon.
          </p>
          <div className="mt-6 space-y-2 text-sm text-slate-700">
            <p>Email: support@booknest.com</p>
            <p>Phone: +1 (555) 101-2020</p>
            <p>Address: 12 Book Street, Austin, TX</p>
          </div>
          <div className="mt-6 rounded-xl bg-slate-900 p-4 text-sm text-slate-200">
            Average response time: under 2 hours during business days.
          </div>
        </section>

        <form className="surface p-7">
          <label className="mb-2 block text-sm font-semibold text-slate-700">Name</label>
          <input
            placeholder="Your full name"
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-slate-500"
          />
          <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-slate-500"
          />
          <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
          <textarea
            placeholder="Tell us what you need help with..."
            className="h-28 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-slate-500"
          />
          <button className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700">
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
