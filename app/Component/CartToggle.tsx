"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartToggle() {
  const { itemCount } = useCart();

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      Cart
      <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-slate-900 px-2 text-xs font-bold text-white dark:bg-slate-100 dark:text-slate-900">
        {itemCount}
      </span>
    </Link>
  );
}
