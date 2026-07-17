import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "@/components/ShopGrid";
import { fetchProducts } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop — Elite Filler Supply",
  description:
    "Browse genuine brand-name dermal fillers from Allergan and Galderma at industry-low prices.",
};

export default async function ShopPage() {
  const products = await fetchProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-sm text-ink-700/60">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-900">Shop</span>
      </nav>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900">
        All Products
      </h1>
      <p className="mt-2 max-w-2xl text-ink-700/70">
        Genuine dermal fillers from Allergan and Galderma, shipped fast from
        the US with full manufacturer packaging.
      </p>
      <div className="mt-8">
        <ShopGrid products={products} />
      </div>
    </div>
  );
}
