"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartPageClient() {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {items.length === 0
              ? "Your cart is empty."
              : `You have ${items.length} item${items.length === 1 ? "" : "s"} in the cart.`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
          >
            Continue shopping
          </Link>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Clear cart
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
          Add a few products and they will appear here.
        </div>
      ) : (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition-colors duration-200 dark:border-slate-700 dark:bg-slate-950">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 border-b border-slate-200 px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700"
              >
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="text-sm text-slate-500">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
                    >
                      -
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded-full bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-sm font-semibold text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] bg-slate-950 px-6 py-5 text-white shadow-xl dark:bg-slate-800">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold">${total.toFixed(2)}</span>
            </div>
            <p className="mt-3 text-sm text-slate-300 dark:text-slate-400">
              Review your cart and update quantities before checkout.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
