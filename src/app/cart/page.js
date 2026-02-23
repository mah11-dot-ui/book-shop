import Link from "next/link";
import { books } from "@/lib/shop-data";

export const metadata = {
  title: "Cart | Book Nest",
};

export default function CartPage() {
  const cartItems = books.slice(0, 3);
  const subtotal = 43.39;
  const shipping = 2.5;
  const total = (subtotal + shipping).toFixed(2);

  return (
    <main className="page-shell">
      <div className="mx-auto w-full max-w-5xl">
        <h1 className="mb-6 text-3xl font-extrabold text-slate-900 md:text-4xl">Your Cart</h1>
        <div className="grid gap-4 md:grid-cols-[1fr_320px]">
          <section className="space-y-3">
            {cartItems.map((item) => (
              <article
                key={item.title}
                className="surface flex items-center justify-between p-4"
              >
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                  <p className="text-sm text-slate-600">by {item.author}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-extrabold text-slate-900">{item.price}</p>
                  <p className="text-xs text-slate-500">Qty: 1</p>
                </div>
              </article>
            ))}
          </section>

          <aside className="surface h-fit p-5">
            <h3 className="text-xl font-extrabold text-slate-900">Order Summary</h3>
            <div className="mt-4 space-y-2 text-sm text-slate-700">
              <p className="flex items-center justify-between">
                <span>Items</span>
                <span>3</span>
              </p>
              <p className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </p>
              <p className="flex items-center justify-between">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </p>
              <p className="flex items-center justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span>${total}</span>
              </p>
            </div>
            <input
              placeholder="Promo code"
              className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500"
            />
            <button className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700">
              Checkout
            </button>
            <Link href="/books" className="mt-3 block text-center text-sm font-semibold text-slate-700 underline">
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
