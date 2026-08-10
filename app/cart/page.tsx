import CartPageClient from "../Component/CartPageClient";

export default function CartPage() {
  return (
    <main className="bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100 px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-6xl">
        <CartPageClient />
      </div>
    </main>
  );
}
