import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — Elite Filler Supply",
  description:
    "Answers to common questions about ordering, licensing, shipping, returns and payments at Elite Filler Supply.",
};

const faqs = [
  {
    q: `Why should I buy from ${site.name}?`,
    a: "We supply genuine, brand-name products at industry-low prices. Our inventory ships from within the United States, which means quick delivery, tracked packages and a support team in your time zone.",
  },
  {
    q: "What is the expiry of the products?",
    a: "Everything we ship carries at least 12 months of remaining shelf life. If a specific item ever falls short of that, we'll let you know before your order ships.",
  },
  {
    q: "How are your prices so low?",
    a: "Volume. We've supplied clinics for years and purchase in large quantities from manufacturers and distributors, which lets us pass significant savings on to you.",
  },
  {
    q: "Are the products genuine? How can I verify that?",
    a: "Yes — every product is an authentic, original item. Each one arrives sealed in the manufacturer's packaging with the lot number, date of manufacture and expiry date printed on the box, so you can verify it yourself on arrival.",
  },
  {
    q: "Do I need a license to buy from you?",
    a: "Yes. We sell only to individuals licensed to inject dermal fillers. You'll need to provide a copy of your medical license before your first order ships. Contact us if you have questions about licensing requirements.",
  },
  {
    q: "What if a product I need isn't listed on your site?",
    a: "Reach out to our customer service team — we're happy to check availability and source the product for you where possible.",
  },
  {
    q: "What are your customer service hours?",
    a: `Live representatives are available ${site.hours}. Outside those hours, email us at ${site.email} and we'll get back to you by the next business day.`,
  },
  {
    q: "Can I order from outside the US?",
    a: "Not at this time — we currently ship to customers within the United States only.",
  },
  {
    q: "What if another company has a cheaper price?",
    a: "We work hard to keep our prices the lowest around. If you find a better price elsewhere, call or email us and we'll do our absolute best to meet or beat it.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Visa, Mastercard and American Express.",
  },
  {
    q: "Do you offer payment terms (e.g. net 30)?",
    a: "No — keeping everything prepaid is part of how we keep prices this low for everyone.",
  },
  {
    q: "Is there a minimum order quantity?",
    a: "No minimums. Order a single syringe or stock the whole clinic — it's up to you.",
  },
  {
    q: "How does shipping work?",
    a: "Ground shipping is FREE on your first order. After that: Overnight AM (before 10:30AM) — $55 · Overnight (Next Day) — $50 · 2-Day Air — $30 · Ground (3–7 business days) — $15. Please note: orders must be in by 3:30 PM EST to qualify for the selected shipping method.",
  },
  {
    q: "How can I track my order?",
    a: "The day your order ships you'll receive a tracking number, so you can follow your package from our warehouse to your door.",
  },
  {
    q: "Can I return or exchange an item?",
    a: `Yes — returns are accepted within 8 working days when the product has a manufacturing defect, arrived damaged, or the wrong item was delivered. Please contact customer service before sending anything back: ${site.phone}.`,
  },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-center text-4xl font-extrabold tracking-tight text-ink-900">
        Frequently Asked <span className="text-gradient">Questions</span>
      </h1>
      <p className="mt-3 text-center text-ink-700/70">
        Everything you need to know about ordering from {site.name}.
      </p>

      <div className="mt-10 space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl border border-brand-100 bg-white p-5 open:shadow-lg open:shadow-brand-600/5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink-900">
              {f.q}
              <span className="text-brand-500 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-700/80">
              {f.a}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-ink-900 p-8 text-center text-white">
        <h2 className="text-xl font-bold">Still have questions?</h2>
        <p className="mt-2 text-sm text-white/70">
          Our team is happy to help with product availability, licensing and
          orders.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-white px-6 py-2.5 text-ink-900 transition-transform hover:scale-105"
          >
            ✉ {site.email}
          </a>
          <a
            href={site.phoneHref}
            className="rounded-full border border-white/30 px-6 py-2.5 transition-colors hover:bg-white/10"
          >
            ☎ {site.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
