import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { fetchProducts } from "@/lib/catalog";
import { site } from "@/lib/site";

const features = [
  {
    icon: "📦",
    title: "No Order Minimum",
    text: "Buy a single syringe for tomorrow's appointment or stock up in bulk for deeper savings — the choice is always yours.",
  },
  {
    icon: "✅",
    title: "100% Genuine Products",
    text: "Every item arrives sealed in the original manufacturer's packaging, complete with lot number, manufacture date and expiration date.",
  },
  {
    icon: "🚚",
    title: "Next-Day Shipping",
    text: "In a rush? Choose overnight delivery. A tracking number is emailed to you the same day your order leaves our warehouse.",
  },
  {
    icon: "💬",
    title: "Priority Support",
    text: "Reach our team any time by phone, text or email — we're here for questions, licensing checks and last-minute orders.",
  },
];

export default async function Home() {
  const products = await fetchProducts();
  const bestsellers = products.filter((p) => p.is_bestseller).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold text-brand-700">
            <span className="h-2 w-2 rounded-full bg-mint-500" /> Trusted by med
            spas & clinics across the US
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-ink-900 sm:text-6xl">
            Elite Fillers. <span className="text-gradient">Better Prices.</span>
            <br />
            Bigger Margins.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-700/70">
            The same top-quality brand-name dermal fillers your patients trust —
            for less, with zero compromise on results.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/30 transition-transform hover:scale-105"
            >
              Shop & Save Today
            </Link>
            <Link
              href="/faq"
              className="rounded-full border border-brand-200 bg-white px-8 py-3.5 font-semibold text-brand-700 transition-colors hover:bg-brand-50"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900">
            Bestsellers
          </h2>
          <Link
            href="/shop"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            View all products →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-ink-900">
            Why {site.name}?
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="card-hover rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/40 p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-2xl">
                  {f.icon}
                </span>
                <h3 className="mt-4 font-bold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-700/70">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The difference */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900">
              The <span className="text-gradient">Elite</span> Difference
            </h2>
            <p className="mt-4 leading-relaxed text-ink-700/80">
              {site.name} supplies medical spas, aesthetic clinics and
              physician offices with 100% authentic products at some of the
              lowest prices in the industry.
            </p>
            <p className="mt-3 leading-relaxed text-ink-700/80">
              Every dermal filler we carry is sourced through original
              manufacturers and ships from within the United States — so you
              get fast delivery, tracked packages and responsive customer
              service on every order. And with no order minimums, you can buy
              exactly what your schedule needs.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-ink-900 px-7 py-3 font-semibold text-white transition-colors hover:bg-ink-800"
            >
              Browse the Catalog
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {products.slice(0, 4).map((p) => (
              <Link
                key={p.slug}
                href={`/product/${p.slug}`}
                className="card-hover relative aspect-square overflow-hidden rounded-2xl border border-brand-100 bg-white"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900">
            What Professionals are Saying
          </h2>
          <figure className="mt-8 rounded-3xl border border-brand-100 bg-gradient-to-b from-brand-50/60 to-white p-8 sm:p-10">
            <div className="text-3xl text-brand-300">“</div>
            <blockquote className="text-lg leading-relaxed text-ink-800">
              Running a small med spa means every dollar counts. Elite Filler
              Supply lets us stock the same trusted brands the big clinics
              carry, at prices that finally make sense for us. Orders arrive
              fast, and the support team actually answers when you call.
            </blockquote>
            <figcaption className="mt-5 text-sm font-semibold text-ink-900">
              Lucy M. <span className="font-normal text-ink-700/60">— Med Spa Owner</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Promo banner */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 px-6 py-12 text-center text-white shadow-xl shadow-brand-600/25">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Get 5% off your first order today
          </h2>
          <p className="mt-3 text-white/85">
            Use code{" "}
            <span className="rounded-lg bg-white/15 px-2.5 py-1 font-mono font-bold tracking-wider">
              {site.couponCode}
            </span>{" "}
            at checkout
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-block rounded-full bg-white px-8 py-3.5 font-bold text-brand-700 transition-transform hover:scale-105"
          >
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
}
