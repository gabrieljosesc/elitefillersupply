import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/site";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white"
    >
      <div className="relative aspect-square overflow-hidden bg-brand-50/50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.compare_at_price && (
          <span className="absolute left-3 top-3 rounded-full bg-mint-500 px-2.5 py-1 text-xs font-bold text-white">
            Save{" "}
            {Math.round(
              (1 - product.price / product.compare_at_price) * 100
            )}
            %
          </span>
        )}
        {!product.in_stock && (
          <span className="absolute right-3 top-3 rounded-full bg-ink-900/80 px-2.5 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">
          {product.brand}
        </span>
        <h3 className="mt-1 font-semibold text-ink-900 group-hover:text-brand-700">
          {product.name}
        </h3>
        <p className="mt-0.5 text-xs text-ink-700/60">{product.subtitle}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="text-lg font-bold text-ink-900">
            {formatPrice(product.price)}
          </span>
          {product.compare_at_price && (
            <span className="text-sm text-ink-700/50 line-through">
              {formatPrice(product.compare_at_price)}
            </span>
          )}
        </div>
        <span className="mt-3 inline-flex items-center justify-center rounded-full bg-brand-50 py-2 text-sm font-semibold text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
          View Product
        </span>
      </div>
    </Link>
  );
}
