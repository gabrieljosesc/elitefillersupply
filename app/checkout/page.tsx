"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { getSupabase } from "@/lib/supabase";
import { formatPrice, shippingMethods, site } from "@/lib/site";

type OrderResult = { number: string; total: number };

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [shipping, setShipping] = useState(shippingMethods[0].id);
  const [couponApplied, setCouponApplied] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderResult | null>(null);
  const [form, setForm] = useState({
    name: "",
    clinic: "",
    email: "",
    phone: "",
    license: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    notes: "",
  });

  useEffect(() => {
    setCouponApplied(sessionStorage.getItem("efs-coupon") === site.couponCode);
  }, []);

  const method = shippingMethods.find((m) => m.id === shipping)!;
  const discount = couponApplied ? subtotal * site.couponRate : 0;
  const total = subtotal - discount + (items.length ? method.price : 0);

  const update = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [k]: e.target.value });

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPlacing(true);

    const orderNumber = `EFS-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
      order_number: orderNumber,
      customer_name: form.name,
      clinic: form.clinic,
      email: form.email,
      phone: form.phone,
      license_number: form.license,
      address: `${form.address}, ${form.city}, ${form.state} ${form.zip}`,
      notes: form.notes,
      items: items.map((i) => ({ slug: i.slug, name: i.name, price: i.price, qty: i.qty })),
      subtotal,
      discount,
      shipping_method: method.label,
      shipping_cost: method.price,
      total,
      coupon: couponApplied ? site.couponCode : null,
      status: "pending",
    };

    const supabase = getSupabase();
    if (supabase) {
      const { error: dbError } = await supabase.from("orders").insert(payload);
      if (dbError) {
        setError(
          "We couldn't submit your order right now. Please try again or contact us at " +
            site.email
        );
        setPlacing(false);
        return;
      }
    }

    clear();
    sessionStorage.removeItem("efs-coupon");
    setOrder({ number: orderNumber, total });
    setPlacing(false);
  };

  if (order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mint-500 text-3xl text-white">
          ✓
        </div>
        <h1 className="mt-5 text-3xl font-extrabold text-ink-900">
          Order received!
        </h1>
        <p className="mt-3 text-ink-700/70">
          Your order <span className="font-bold text-ink-900">{order.number}</span>{" "}
          ({formatPrice(order.total)}) has been submitted. Our team will reach
          out to verify your medical license and confirm payment before
          shipping. A confirmation will be sent to your email.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3 font-semibold text-white shadow-md shadow-brand-600/25"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-ink-900">
          Nothing to check out
        </h1>
        <p className="mt-2 text-ink-700/70">Your cart is empty.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-3 font-semibold text-white"
        >
          Shop All Products
        </Link>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-brand-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
        Checkout
      </h1>

      <form onSubmit={placeOrder} className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Billing */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-brand-100 bg-white p-6">
            <h2 className="font-bold text-ink-900">Billing Details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input required placeholder="Full name *" value={form.name} onChange={update("name")} className={inputCls} />
              <input placeholder="Clinic / business name" value={form.clinic} onChange={update("clinic")} className={inputCls} />
              <input required type="email" placeholder="Email address *" value={form.email} onChange={update("email")} className={inputCls} />
              <input required placeholder="Phone *" value={form.phone} onChange={update("phone")} className={inputCls} />
              <input required placeholder="Medical license number *" value={form.license} onChange={update("license")} className={`${inputCls} sm:col-span-2`} />
              <input required placeholder="Street address *" value={form.address} onChange={update("address")} className={`${inputCls} sm:col-span-2`} />
              <input required placeholder="City *" value={form.city} onChange={update("city")} className={inputCls} />
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="State *" value={form.state} onChange={update("state")} className={inputCls} />
                <input required placeholder="ZIP *" value={form.zip} onChange={update("zip")} className={inputCls} />
              </div>
              <textarea placeholder="Order notes (optional)" value={form.notes} onChange={update("notes")} rows={3} className={`${inputCls} sm:col-span-2`} />
            </div>
            <p className="mt-3 text-xs text-ink-700/60">
              We only sell to licensed professionals. A copy of your medical
              license is required before your first order ships.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-100 bg-white p-6">
            <h2 className="font-bold text-ink-900">Shipping Method</h2>
            <div className="mt-4 space-y-2">
              {shippingMethods.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition-colors ${
                    shipping === m.id
                      ? "border-brand-500 bg-brand-50"
                      : "border-brand-100 hover:border-brand-300"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shipping === m.id}
                      onChange={() => setShipping(m.id)}
                      className="accent-brand-600"
                    />
                    {m.label}
                  </span>
                  <span className="font-semibold">{formatPrice(m.price)}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-700/60">
              Orders must be in by 3:30 PM EST to qualify for the selected
              shipping method. Ground shipping is free on your first order —
              we'll apply it when we confirm your order.
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-brand-100 bg-white p-6">
          <h2 className="text-lg font-bold text-ink-900">Your Order</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.slug} className="flex justify-between gap-2">
                <span className="text-ink-700/80">
                  {i.name} <span className="text-ink-700/50">× {i.qty}</span>
                </span>
                <span className="font-semibold">
                  {formatPrice(i.price * i.qty)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-brand-100 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Subtotal</dt>
              <dd className="font-semibold">{formatPrice(subtotal)}</dd>
            </div>
            {couponApplied && (
              <div className="flex justify-between text-mint-600">
                <dt>Discount ({site.couponCode})</dt>
                <dd>−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Shipping</dt>
              <dd className="font-semibold">{formatPrice(method.price)}</dd>
            </div>
            <div className="flex justify-between border-t border-brand-100 pt-3 text-base">
              <dt className="font-bold text-ink-900">Total</dt>
              <dd className="font-extrabold text-ink-900">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>

          {error && <p className="mt-3 text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={placing}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 py-3 font-semibold text-white shadow-md shadow-brand-600/25 transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {placing ? "Placing order…" : "Place Order"}
          </button>
          <p className="mt-3 text-center text-xs text-ink-700/60">
            We accept Visa, Mastercard and American Express. Payment is
            collected after order confirmation.
          </p>
        </div>
      </form>
    </div>
  );
}
