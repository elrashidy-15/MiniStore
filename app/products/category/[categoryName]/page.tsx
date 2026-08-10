import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "../../../Component/AddToCartButton";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoryName: string }>;
}) {
  const { categoryName } = await params;
  const res = await fetch(
    `https://dummyjson.com/products/category/${categoryName}`,
  );
  const data = await res.json();
  const products = data.products;

  interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    thumbnail: string;
  }

  return (
    <main className="bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100 px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product: Product, index: number) => (
            <article
              key={product.id}
              className="flex flex-col min-w-0 overflow-hidden rounded-2xl bg-white p-4 text-slate-900 shadow-lg ring-1 ring-slate-200 transition hover:-translate-y-0.5 motion-reduce:transform-none dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800"
            >
              <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  width={320}
                  height={320}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="aspect-[4/3] w-full object-cover rounded-t-2xl"
                />
              </div>

              <div className="flex flex-1 min-h-0 flex-col justify-between gap-4 p-3 text-center sm:text-left sm:p-4">
                <div>
                  <h1 className="break-normal whitespace-normal text-base sm:text-lg font-bold">
                    {product.title}
                  </h1>
                  <h5 className="text-sm sm:text-base">{product.price}$</h5>
                </div>
                <div>
                  <hr className="mx-auto my-3 w-1/2 border-slate-200 sm:mx-0 dark:border-slate-700" />
                  <p className="break-words break-normal whitespace-normal text-sm text-slate-700 dark:text-slate-300">
                    {product.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <AddToCartButton
                    id={product.id}
                    title={product.title}
                    price={product.price}
                    thumbnail={product.thumbnail}
                  />
                  <Link
                    href={`/products/category/details/${product.id}`}
                    className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
