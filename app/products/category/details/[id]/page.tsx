import Image from "next/image";
import AddToCartButton from "../../../../Component/AddToCartButton";

async function Details(id: string) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) {
    throw new Error("Failed to get details");
  }
  return res.json();
}

export default async function productDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await Details(id);

  return (
    <main className="bg-white text-slate-950 dark:bg-slate-950 dark:text-slate-100 px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-6 rounded-[2rem] bg-white p-5 shadow-2xl sm:p-8 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            {product.category}
          </span>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold sm:text-4xl text-slate-950 dark:text-slate-100">
              {product.title}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Brand:{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {product.brand}
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[1.5rem] bg-slate-100 shadow-lg dark:bg-slate-800">
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={800}
              height={600}
              loading="eager"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <div className="space-y-3">
              <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 sm:text-3xl">
                ${product.price}{" "}
                <span className="text-sm font-normal text-slate-400 dark:text-slate-500 line-through">
                  {product.discountPercentage
                    ? `$${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}`
                    : ""}
                </span>
              </div>
              <p className="break-normal whitespace-normal text-sm leading-relaxed text-slate-700 sm:text-base">
                {product.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                ⭐ {product.rating}
              </span>
              <span>
                {product.stock > 0
                  ? `In Stock: ${product.stock}`
                  : "Out of Stock"}
              </span>
            </div>

            <div className="rounded-3xl bg-slate-100 p-4 text-sm text-slate-700 shadow-inner dark:bg-slate-800 dark:text-slate-300">
              <p className="font-semibold">Product details</p>
              <p>Category: {product.category}</p>
              <p>Brand: {product.brand}</p>
              <p>Stock: {product.stock}</p>
            </div>

            <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between">
              <AddToCartButton
                id={product.id}
                title={product.title}
                price={product.price}
                thumbnail={product.thumbnail}
              />
              <div className="text-sm text-slate-500">
                <p className="font-semibold">Price</p>
                <p>${product.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {product.images && product.images.length > 1 && (
          <div>
            <h3 className="text-xl font-semibold mb-4">Product Gallery</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {product.images.map((img: string, index: number) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                  <Image
                    src={img}
                    alt={`${product.title} ${index}`}
                    width={320}
                    height={240}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
