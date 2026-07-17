export type Product = {
  id: number;
  slug: string;
  name: string;
  brand: "Allergan" | "Galderma";
  category: string;
  sku: string;
  price: number;
  compare_at_price: number | null;
  subtitle: string;
  description: string;
  pack: string[];
  benefits: string[];
  duration: string | null;
  image: string;
  in_stock: boolean;
  is_bestseller: boolean;
};

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};
