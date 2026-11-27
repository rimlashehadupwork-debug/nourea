"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  CATEGORY_OPTIONS,
  deleteProduct,
  isSupabaseConfigured,
  listProducts,
  updateProduct,
  type AdminProduct,
} from "@/lib/adminProducts";

const FILTERS = ["All", ...CATEGORY_OPTIONS];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let active = true;
    listProducts().then((data) => {
      if (active) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory =
        category === "All" || p.category === category;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  const toggleStock = async (product: AdminProduct) => {
    const next = !product.inStock;
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, inStock: next } : p)),
    );
    try {
      await updateProduct(product.id, { inStock: next });
    } catch (error) {
      console.warn(error);
    }
  };

  const onDelete = async (product: AdminProduct) => {
    if (!window.confirm(`Delete “${product.title}”? This cannot be undone.`))
      return;
    setProducts((prev) => prev.filter((p) => p.id !== product.id));
    try {
      await deleteProduct(product.id);
    } catch (error) {
      console.warn(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl text-[#5E2C36]">Products</h1>
          <p className="mt-1 text-xs text-[#2A1E20]/55">
            {isSupabaseConfigured
              ? "Connected to Supabase"
              : "Preview mode — using local fallback data"}
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 bg-[#5E2C36] px-5 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.75} />
          Add Product
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="w-full border border-[#D4B499]/70 bg-[#EFE5D8] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setCategory(filter)}
              className={`rounded-full border px-4 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.15em] transition-colors ${
                category === filter
                  ? "border-[#5E2C36] bg-[#5E2C36] text-[#F7F2EC]"
                  : "border-[#D4B499]/70 text-[#5E2C36] hover:border-[#A6757B] hover:text-[#A6757B]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-[#C89D54]/50 bg-[#EFE5D8]">
        {loading ? (
          <p className="px-6 py-16 text-center text-sm text-[#2A1E20]/55">
            Loading products…
          </p>
        ) : filtered.length === 0 ? (
          <p className="px-6 py-16 text-center font-serif text-xl text-[#5E2C36]">
            No products found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-[#D4B499]/60 text-[0.55rem] uppercase tracking-[0.18em] text-[#2A1E20]/50">
                  <th className="px-6 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Metals</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Badge</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4B499]/50">
                {filtered.map((product) => (
                  <tr key={product.id} className="text-sm text-[#2A1E20]">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-md bg-[#F7F2EC]">
                          {product.images[0] && (
                            <Image
                              src={product.images[0]}
                              alt={product.title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-[#2A1E20]">
                            {product.title}
                          </p>
                          <p className="text-xs uppercase tracking-[0.12em] text-[#2A1E20]/50">
                            {product.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">{product.category}</td>
                    <td className="px-4 py-4">
                      <span className="text-xs text-[#2A1E20]/70">
                        {product.metals.join(", ")}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[#5E2C36]">
                      Rs. {product.price.toLocaleString("en-PK")}
                    </td>
                    <td className="px-4 py-4">
                      {product.badge !== "None" ? (
                        <span
                          className={`rounded-full px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] ${
                            product.badge === "Bestseller"
                              ? "bg-[#A6757B] text-[#F7F2EC]"
                              : "bg-[#5E2C36] text-[#F7F2EC]"
                          }`}
                        >
                          {product.badge}
                        </span>
                      ) : (
                        <span className="text-xs text-[#2A1E20]/40">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => toggleStock(product)}
                        className={`rounded-full px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                          product.inStock
                            ? "bg-[#C89D54] text-[#2A1E20]"
                            : "bg-[#A6757B] text-[#F7F2EC]"
                        }`}
                      >
                        {product.inStock ? "In Stock" : "Out"}
                      </button>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/new?id=${product.id}`}
                          aria-label={`Edit ${product.title}`}
                          className="flex h-8 w-8 items-center justify-center border border-[#D4B499]/70 text-[#5E2C36] transition-colors hover:border-[#C89D54] hover:text-[#A6757B]"
                        >
                          <Pencil className="h-4 w-4" strokeWidth={1.5} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => onDelete(product)}
                          aria-label={`Delete ${product.title}`}
                          className="flex h-8 w-8 items-center justify-center border border-[#D4B499]/70 text-[#5E2C36] transition-colors hover:border-[#A6757B] hover:text-[#A6757B]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}