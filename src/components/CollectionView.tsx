"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { categories, featuredProducts } from "@/data/nouraeData";

type SortKey = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const parsePrice = (price: string) =>
  Number(price.replace(/[^0-9]/g, "")) || 0;

export default function CollectionView({ slug }: { slug: string }) {
  const [sort, setSort] = useState<SortKey>("featured");

  const category = categories.find((c) => c.slug === slug);
  const title = slug === "all" ? "All Jewelry" : (category?.name ?? "Collection");

  const products = useMemo(() => {
    const filtered =
      slug === "all"
        ? featuredProducts
        : featuredProducts.filter((p) => p.category === slug);

    const sorted = [...filtered];
    if (sort === "price-asc") {
      sorted.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    return sorted;
  }, [slug, sort]);

  return (
    <main className="bg-[#F7F2EC]">
      <section className="border-b border-[#D4B499]/50 bg-[#EFE5D8] px-6 py-20 text-center lg:py-28">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#A6757B]">
          The Collection
        </p>
        <h1 className="mt-5 font-serif text-4xl text-[#5E2C36] md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#2A1E20]/70">
          Hand-finished fine jewelry in soft gold, champagne, and rose tones.
        </p>
      </section>

      <section className="px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-[#2A1E20]/60">
              {products.length} pieces
            </p>
            <label className="flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-[#2A1E20]/60">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="border border-[#D4B499]/70 bg-transparent px-3 py-2 text-[#5E2C36] focus:border-[#C89D54] focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {products.length === 0 ? (
            <p className="py-24 text-center font-serif text-2xl text-[#5E2C36]">
              No pieces in this collection yet.
            </p>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EFE5D8]">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {product.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#A6757B] px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-[#F7F2EC]">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-5">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2A1E20]">
                      {product.name}
                    </h2>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.15em] text-[#2A1E20]/55">
                      {product.metal}
                    </p>
                    <p className="mt-2 text-sm text-[#5E2C36]">{product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}