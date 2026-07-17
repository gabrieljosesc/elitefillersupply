# Elite Filler Supply

E-commerce storefront for brand-name dermal fillers, built with **Next.js (App Router) + Tailwind CSS + Supabase**.

## Pages & features

- **Home** — hero, bestsellers, "Why us" features, difference section, testimonial, 5% first-order promo (code `FIRST5`)
- **Shop** (`/shop`) — all 10 products with sorting (name / price)
- **Product pages** (`/product/[slug]`) — pricing, pack contents, benefits, duration, related products, add to cart
- **Cart** (`/cart`) — quantity controls, coupon code `FIRST5` (5% off), order summary
- **Checkout** (`/checkout`) — billing details + medical license field, shipping methods, order is saved to Supabase
- **My Account** (`/account`) — Supabase email/password auth + order history
- **FAQ** (`/faq`) — licensing, shipping, returns, payment policies

The site works out of the box **without** Supabase (products load from `lib/products.ts`). Once Supabase is configured, products are read from the database and checkout orders are stored there.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.local.example` to `.env.local` and fill in your project URL + keys (Project Settings → API).
3. In the Supabase **SQL Editor**, run the contents of [`supabase/schema.sql`](supabase/schema.sql) (creates `products` + `orders` tables with RLS).
4. Seed the products: `node scripts/seed.mjs`
5. Restart the dev server. Products now come from Supabase, checkout writes orders, and `/account` supports sign-up/sign-in (enable Email auth in Supabase → Authentication → Providers).

## Things to update before launch

- **Phone number** — placeholder `1-888-417-3025` lives in [`lib/site.ts`](lib/site.ts) (one place, used everywhere).
- **Address** — also in `lib/site.ts` (currently a placeholder).
- Product images are in `public/products/` and referenced by the catalog.

## Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4
- Supabase (Postgres, Auth, RLS)
- Cart state: React context + `localStorage`
