-- Elite Filler Supply — Supabase schema
-- Run this in the Supabase SQL editor (or via supabase db push).

create table if not exists public.products (
  id bigint primary key,
  slug text unique not null,
  name text not null,
  brand text not null,
  category text not null,
  sku text not null,
  price numeric(10, 2) not null,
  compare_at_price numeric(10, 2),
  subtitle text not null default '',
  description text not null default '',
  pack jsonb not null default '[]',
  benefits jsonb not null default '[]',
  duration text,
  image text not null,
  in_stock boolean not null default true,
  is_bestseller boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  order_number text unique not null,
  customer_name text not null,
  clinic text,
  email text not null,
  phone text not null,
  license_number text not null,
  address text not null,
  notes text,
  items jsonb not null default '[]',
  subtotal numeric(10, 2) not null,
  discount numeric(10, 2) not null default 0,
  shipping_method text not null,
  shipping_cost numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  coupon text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- Products are public to read; writes only via service role.
drop policy if exists "Products are viewable by everyone" on public.products;
create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

-- Anyone (guest checkout) can create an order.
drop policy if exists "Anyone can place an order" on public.orders;
create policy "Anyone can place an order"
  on public.orders for insert
  with check (true);

-- Signed-in users can view their own orders (matched by email).
drop policy if exists "Users can view their own orders" on public.orders;
create policy "Users can view their own orders"
  on public.orders for select
  using (auth.jwt() ->> 'email' = email);
