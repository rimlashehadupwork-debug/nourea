"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { featuredProducts } from "@/data/nouraeData";
import { useStore } from "@/context/StoreContext";

export default function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.style.overflow = isSearchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) setQuery("");
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return featuredProducts.slice(0, 4);
    return featuredProducts.filter((p) =>
      [p.name, p.metal, p.category, p.description]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  return (
    <div
      className={`fixed inset-0 z-[70] ${
        isSearchOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isSearchOpen}
    >
      <div
        onClick={closeSearch}
        className={`absolute inset-0 bg-[#2A1E20]/50 backdrop-blur-sm transition-opacity duration-300 ${
          isSearchOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute inset-x-0 top-0 mx-auto max-w-3xl bg-[#F7F2EC] px-6 py-8 shadow-2xl transition-transform duration-300 ease-out ${
          isSearchOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-[#D4B499]/60 pb-4">
          <Search
            className="h-5 w-5 text-[#C89D54]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jewelry, metals, collections…"
            className="flex-1 bg-transparent text-lg text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={closeSearch}
            className="text-[#5E2C36] transition-colors hover:text-[#A6757B]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-5 text-[0.65rem] uppercase tracking-[0.25em] text-[#2A1E20]/50">
          {query.trim() ? "Results" : "Popular"}
        </p>

        {results.length === 0 ? (
          <p className="py-10 text-center font-serif text-xl text-[#5E2C36]">
            No pieces match “{query}”.
          </p>
        ) : (
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {results.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/products/${product.slug}`}
                  onClick={closeSearch}
                  className="group flex items-center gap-4"
                >
                  <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-[#EFE5D8]">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.12em] text-[#2A1E20] group-hover:text-[#A6757B]">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#2A1E20]/55">{product.metal}</p>
                    <p className="text-xs text-[#5E2C36]">{product.price}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}