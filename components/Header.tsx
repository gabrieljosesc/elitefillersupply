"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "All Products" },
  { href: "/account", label: "My Account" },
  { href: "/cart", label: "Cart" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Top contact strip */}
      <div className="bg-ink-900 text-white/90 text-xs sm:text-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5">
          <a href={site.phoneHref} className="hover:text-mint-400 transition-colors">
            ☎ {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="hover:text-mint-400 transition-colors"
          >
            ✉ {site.email}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-brand-100 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-mint-500 font-bold text-white">
              E
            </span>
            <span className="text-lg font-extrabold tracking-tight text-ink-900">
              Elite<span className="text-brand-600">Filler</span>Supply
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  pathname === l.href
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-700 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {l.label}
                {l.href === "/cart" && count > 0 && (
                  <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
            ))}
            <Link
              href="/shop"
              className="ml-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition-transform hover:scale-[1.03]"
            >
              Shop Now
            </Link>
          </nav>

          <button
            className="rounded-lg border border-brand-100 p-2 text-ink-900 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="border-t border-brand-100 bg-white px-4 py-2 md:hidden">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-brand-50"
              >
                {l.label}
                {l.href === "/cart" && count > 0 && (
                  <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
