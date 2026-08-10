"use client";

import Link from "next/link";
import CartToggle from "./CartToggle";

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-center gap-2 bg-white px-3 py-3 shadow-sm">
      <Link
        className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-[11px] text-slate-700 transition hover:bg-slate-100 sm:px-3 sm:text-sm"
        href="/"
      >
        AllProduct
      </Link>
      <Link
        className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-[11px] text-slate-700 transition hover:bg-slate-100 sm:px-3 sm:text-sm"
        href="/products/category/beauty"
      >
        Beauty
      </Link>
      <Link
        className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-[11px] text-slate-700 transition hover:bg-slate-100 sm:px-3 sm:text-sm"
        href="/products/category/fragrances"
      >
        Fragrances
      </Link>
      <Link
        className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-[11px] text-slate-700 transition hover:bg-slate-100 sm:px-3 sm:text-sm"
        href="/products/category/furniture"
      >
        Furniture
      </Link>
      <Link
        className="shrink-0 rounded-2xl border border-slate-200 bg-slate-50 px-2 py-2 text-center text-[11px] text-slate-700 transition hover:bg-slate-100 sm:px-3 sm:text-sm"
        href="/products/category/groceries"
      >
        Groceries
      </Link>
      <div className="ml-auto shrink-0">
        <CartToggle />
      </div>
    </nav>
  );
}
