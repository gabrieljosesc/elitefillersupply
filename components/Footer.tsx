import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-mint-500 font-bold text-white">
              E
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              Elite<span className="text-brand-400">Filler</span>Supply
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Helping clinics save up to 30% on leading brand-name dermal fillers
            like Juvederm and Restylane — genuine products, shipped fast from
            the US.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="text-white/80 hover:text-mint-400">Home</Link></li>
            <li><Link href="/shop" className="text-white/80 hover:text-mint-400">All Products</Link></li>
            <li><Link href="/account" className="text-white/80 hover:text-mint-400">My Account</Link></li>
            <li><Link href="/cart" className="text-white/80 hover:text-mint-400">Cart</Link></li>
            <li><Link href="/faq" className="text-white/80 hover:text-mint-400">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-mint-400">
                ✉ {site.email}
              </a>
            </li>
            <li>
              <a href={site.phoneHref} className="hover:text-mint-400">
                ☎ {site.phone}
              </a>
            </li>
            <li className="leading-relaxed text-white/60">
              {site.address.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-white/50">
          Copyright © {new Date().getFullYear()} {site.name}. All rights
          reserved. Products sold to licensed medical professionals only.
        </div>
      </div>
    </footer>
  );
}
