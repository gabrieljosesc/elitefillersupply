"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, site } from "@/lib/site";

export default function CartPage() {
  const { items, subtotal, setQty, removeItem } = useCart();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  useEffect(() => {
    setApplied(sessionStorage.getItem("efs-coupon") === site.couponCode);
  }, []);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === site.couponCode) {
      setApplied(true);
      sessionStorage.setItem("efs-coupon", site.couponCode);
      setCouponMsg(`Code ${site.couponCode} applied — 5% off!`);
    } else {
      setCouponMsg("That code isn't valid.");
    }
  };

  const discount = applied ? subtotal * site.couponRate : 0;
  const total = subtotal - discount;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <div className="text-5xl">🛒</div>
        <h1 className="mt-4 text-3xl font-extrabold text-ink-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-ink-700/70">
          Browse the catalog to find the products your clinic needs.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3 font-semibold text-white shadow-md shadow-brand-600/25"
        >
          Shop All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
        Your Cart
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-50"
              >
                <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${item.slug}`}
                  className="font-semibold text-ink-900 hover:text-brand-700"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-ink-700/60">
                  {formatPrice(item.price)} each
                </p>
              </div>
              <div className="flex items-center rounded-full border border-brand-200">
                <button
                  onClick={() => setQty(item.slug, item.qty - 1)}
                  className="px-3 py-1.5 font-bold text-brand-600"
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  −
                </button>
                <span className="w-7 text-center text-sm font-semibold">
                  {item.qty}
                </span>
                <button
                  onClick={() => setQty(item.slug, item.qty + 1)}
                  className="px-3 py-1.5 font-bold text-brand-600"
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>
              <div className="w-24 text-right font-bold text-ink-900">
                {formatPrice(item.price * item.qty)}
              </div>
              <button
                onClick={() => removeItem(item.slug)}
                className="text-ink-700/40 transition-colors hover:text-red-500"
                aria-label={`Remove ${item.name}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="text-lg font-bold text-ink-900">Order Summary</h2>

          <div className="mt-4 flex gap-2">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon code"
              className="w-full rounded-full border border-brand-200 px-4 py-2 text-sm outline-none focus:border-brand-500"
            />
            <button
              onClick={applyCoupon}
              className="rounded-full bg-ink-900 px-5 py-2 text-sm font-semibold text-white hover:bg-ink-800"
            >
              Apply
            </button>
          </div>
          {couponMsg && (
            <p className={`mt-2 text-xs ${applied ? "text-mint-600" : "text-red-500"}`}>
              {couponMsg}
            </p>
          )}

          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Subtotal</dt>
              <dd className="font-semibold">{formatPrice(subtotal)}</dd>
            </div>
            {applied && (
              <div className="flex justify-between text-mint-600">
                <dt>Discount ({site.couponCode})</dt>
                <dd>−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Shipping</dt>
              <dd className="text-ink-700/70">Calculated at checkout</dd>
            </div>
            <div className="flex justify-between border-t border-brand-100 pt-3 text-base">
              <dt className="font-bold text-ink-900">Total</dt>
              <dd className="font-extrabold text-ink-900">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>

          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-gradient-to-r from-brand-600 to-brand-500 py-3 text-center font-semibold text-white shadow-md shadow-brand-600/25 transition-transform hover:scale-[1.02]"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/shop"
            className="mt-3 block text-center text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            ← Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
