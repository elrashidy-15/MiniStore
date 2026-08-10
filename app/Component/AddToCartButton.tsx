"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToCartButton({
  id,
  title,
  price,
  thumbnail,
}: {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem({ id, title, price, thumbnail });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg transition duration-200 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-300 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
    >
      {added ? "Added" : "Add to Cart"}
    </button>
  );
}
