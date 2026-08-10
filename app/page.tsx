import Product from "./products/page";

export default function Home() {
  return (
    <main className="bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100 flex min-h-screen flex-col items-center justify-start px-4 py-6 sm:px-6 sm:py-8">
      <div className="w-full max-w-7xl">
        <Product />
      </div>
    </main>
  );
}
