"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const router = useRouter();

  if (!product.in_stock) {
    return (
      <div className="rounded-xl bg-ink-900/5 px-5 py-3 font-semibold text-ink-700/60">
        Out of stock
      </div>
    );
  }

  const add = () => {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      qty
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-full border border-brand-200 bg-white">
        <button
          onClick={() => setQty(Math.max(1, qty - 1))}
          className="px-4 py-2.5 text-lg font-bold text-brand-600 hover:text-brand-800"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="w-8 text-center font-semibold">{qty}</span>
        <button
          onClick={() => setQty(qty + 1)}
          className="px-4 py-2.5 text-lg font-bold text-brand-600 hover:text-brand-800"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button
        onClick={add}
        className="rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3 font-semibold text-white shadow-md shadow-brand-600/25 transition-transform hover:scale-[1.03]"
      >
        {added ? "✓ Added to cart" : "Add to Cart"}
      </button>
      <button
        onClick={() => {
          add();
          router.push("/cart");
        }}
        className="rounded-full border border-brand-300 px-8 py-3 font-semibold text-brand-700 transition-colors hover:bg-brand-50"
      >
        Buy Now
      </button>
    </div>
  );
}
