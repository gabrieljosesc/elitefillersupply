// Seeds the Supabase `products` table from the local catalog.
// Usage:
//   1. Fill in .env.local (NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY)
//   2. Run the SQL in supabase/schema.sql in the Supabase SQL editor
//   3. node scripts/seed.mjs
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

// Minimal .env.local loader (no dotenv dependency needed)
const envPath = path.resolve(process.cwd(), ".env.local");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing env vars. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
  process.exit(1);
}

// Import the catalog (TypeScript source parsed via a light transform)
const src = readFileSync(path.resolve("lib/products.ts"), "utf8");
const arrayMatch = src.match(/export const products[^=]*=\s*(\[[\s\S]*?\n\]);/);
if (!arrayMatch) {
  console.error("Could not parse lib/products.ts");
  process.exit(1);
}
// eslint-disable-next-line no-eval
const products = (0, eval)(arrayMatch[1]);

const supabase = createClient(url, serviceKey);

const { error } = await supabase.from("products").upsert(products, {
  onConflict: "id",
});

if (error) {
  console.error("Seed failed:", error.message);
  process.exit(1);
}
console.log(`Seeded ${products.length} products into Supabase ✔`);
