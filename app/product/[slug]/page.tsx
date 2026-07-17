import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { fetchProduct, fetchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} — Elite Filler Supply`,
    description: product.description.slice(0, 155),
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) notFound();

  const all = await fetchProducts();
  const related = all
    .filter((p) => p.slug !== product.slug && p.brand === product.brand)
    .slice(0, 4);

  const discount = product.compare_at_price
    ? Math.round((1 - product.price / product.compare_at_price) * 100)
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-sm text-ink-700/60">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-brand-600">{product.brand}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink-900">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-brand-100 bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {discount && (
            <span className="absolute left-4 top-4 rounded-full bg-mint-500 px-3 py-1.5 text-sm font-bold text-white">
              Save {discount}%
            </span>
          )}
        </div>

        {/* Summary */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-500">
            {product.brand} · {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-1 text-ink-700/60">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-4xl font-extrabold text-ink-900">
              {formatPrice(product.price)}
            </span>
            {product.compare_at_price && (
              <span className="text-xl text-ink-700/50 line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-ink-700/80">
            {product.description}
          </p>

          <div className="mt-7">
            <AddToCart product={product} />
          </div>

          <div className="mt-8 rounded-2xl border border-brand-100 bg-white p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-ink-900">
              <span className="text-mint-600">✓</span> Guaranteed safe checkout
            </p>
            <p className="mt-2 text-ink-700/70">
              SKU: <span className="font-medium text-ink-900">{product.sku}</span>
              <span className="mx-2">·</span>
              Categories:{" "}
              <span className="font-medium text-ink-900">
                {product.brand}, {product.category}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="font-bold text-ink-900">The pack consists of</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700/80">
            {product.pack.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-brand-500">•</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="font-bold text-ink-900">Benefits</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-700/80">
            {product.benefits.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-mint-600">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="font-bold text-ink-900">How long do results last?</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-700/80">
            {product.duration
              ? `Results are visible right after the first treatment. ${product.duration}, depending on individual factors such as skin type, age, lifestyle and the technique used by the medical professional.`
              : "Duration varies by patient and treatment area. Contact us for details."}
          </p>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">
            Related products
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
