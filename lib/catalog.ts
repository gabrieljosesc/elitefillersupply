import { getSupabase } from "./supabase";
import { products as localProducts, getProductBySlug } from "./products";
import type { Product } from "./types";

// Fetch the catalog from Supabase when configured; otherwise use the
// bundled local data so the site works out of the box.
export async function fetchProducts(): Promise<Product[]> {
  const supabase = getSupabase();
  if (!supabase) return localProducts;
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("name", { ascending: true });
  if (error || !data || data.length === 0) return localProducts;
  return data as Product[];
}

export async function fetchProduct(slug: string): Promise<Product | undefined> {
  const supabase = getSupabase();
  if (!supabase) return getProductBySlug(slug);
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return getProductBySlug(slug);
  return data as Product;
}
