import { featuredProducts } from "@/data/nouraeData";

export type AdminProduct = {
  id: string;
  title: string;
  slug: string;
  category: string;
  metals: string[];
  sizes: string[];
  price: number;
  compareAtPrice: number | null;
  badge: string;
  description: string;
  craftsmanship: string[];
  images: string[];
  inStock: boolean;
};

export const CATEGORY_OPTIONS = [
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Bridal Sets",
];

export const METAL_OPTIONS = [
  "18k Soft Gold",
  "Rose Gold",
  "Champagne Vermeil",
];

export const SIZE_OPTIONS = ["5", "6", "7", "8", "One Size"];

export const BADGE_OPTIONS = ["None", "Bestseller", "New"];

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

const parsePrice = (price: string) =>
  Number(price.replace(/[^0-9]/g, "")) || 0;

const categoryLabel = (slug: string) =>
  CATEGORY_OPTIONS.find((c) => c.toLowerCase().replace(/\s+/g, "-") === slug) ??
  "Rings";

const FALLBACK_PRODUCTS: AdminProduct[] = featuredProducts.map((p) => ({
  id: p.id,
  title: p.name,
  slug: p.slug,
  category: categoryLabel(p.category),
  metals: p.metals,
  sizes: p.sizes,
  price: parsePrice(p.price),
  compareAtPrice: null,
  badge: p.badge === "Limited" || p.badge === "Signature" ? "None" : p.badge,
  description: p.description,
  craftsmanship: [
    "Hand-finished in our atelier",
    "Hallmarked 18k gold & authentic gemstones",
  ],
  images: p.images,
  inStock: true,
}));

// In-memory fallback store (used when Supabase is not connected).
let localProducts: AdminProduct[] = [...FALLBACK_PRODUCTS];

function headers() {
  return {
    apikey: SUPABASE_KEY as string,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
  };
}

export async function listProducts(): Promise<AdminProduct[]> {
  if (!isSupabaseConfigured) return localProducts;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`,
      { headers: headers(), cache: "no-store" },
    );
    if (!res.ok) throw new Error(`List failed: ${res.status}`);
    return (await res.json()) as AdminProduct[];
  } catch (error) {
    console.warn("Supabase listProducts fallback:", error);
    return localProducts;
  }
}

export async function createProduct(
  input: Omit<AdminProduct, "id">,
): Promise<AdminProduct> {
  if (!isSupabaseConfigured) {
    const created: AdminProduct = {
      ...input,
      id: `local-${Date.now()}`,
    };
    localProducts = [created, ...localProducts];
    return created;
  }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=representation" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Create failed: ${res.status}`);
  const [created] = (await res.json()) as AdminProduct[];
  return created;
}

export async function updateProduct(
  id: string,
  patch: Partial<AdminProduct>,
): Promise<void> {
  if (!isSupabaseConfigured) {
    localProducts = localProducts.map((p) =>
      p.id === id ? { ...p, ...patch } : p,
    );
    return;
  }
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: headers(),
      body: JSON.stringify(patch),
    },
  );
  if (!res.ok) throw new Error(`Update failed: ${res.status}`);
}

export async function deleteProduct(id: string): Promise<void> {
  if (!isSupabaseConfigured) {
    localProducts = localProducts.filter((p) => p.id !== id);
    return;
  }
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`,
    { method: "DELETE", headers: headers() },
  );
  if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
}