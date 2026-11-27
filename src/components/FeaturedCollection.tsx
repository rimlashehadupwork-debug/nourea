"use client";

import { useMemo, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { featuredProducts } from "@/data/nouraeData";
import { useStore } from "@/context/StoreContext";

const FILTERS = [
  { label: "All", slug: "all" },
  { label: "Rings", slug: "rings" },
  { label: "Necklaces", slug: "necklaces" },
  { label: "Earrings", slug: "earrings" },
  { label: "Bracelets", slug: "bracelets" },
];

const badgeStyles: Record<string, string> = {
  Bestseller: "bg-[#A6757B] text-[#F7F2EC]",
  New: "bg-[#5E2C36] text-[#F7F2EC]",
  Limited: "bg-[#EFE5D8] text-[#5E2C36]",
  Signature: "bg-[#EFE5D8] text-[#5E2C36]",
};

export default function FeaturedCollection() {
  const [active, setActive] = useState("all");
  const { toggleWishlist, isWishlisted, addToCart } = useStore();

  const products = useMemo(
    () =>
      active === "all"
        ? featuredProducts
        : featuredProducts.filter((p) => p.category === active),
    [active],
  );

  const handleWishlist = (e: MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
  };

  return (
    <section className="bg-[#F7F2EC] px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-serif text-4xl text-[#2A1E20] md:text-5xl">
            The Signature Collection
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#2A1E20]/70 md:text-base">
            Considered silhouettes in soft gold and rose tones, made to be worn
            and treasured every day.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.slug}
              type="button"
              onClick={() => setActive(filter.slug)}
              className={`rounded-full border px-5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                active === filter.slug
                  ? "border-[#5E2C36] bg-[#5E2C36] text-[#F7F2EC]"
                  : "border-[#D4B499]/60 text-[#5E2C36] hover:border-[#A6757B] hover:text-[#A6757B]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const wished = isWishlisted(product.id);
            return (
              <article key={product.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EFE5D8]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  {product.images[1] && (
                    <Image
                      src={product.images[1]}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}

                  <Link
                    href={`/products/${product.slug}`}
                    aria-label={`View ${product.name}`}
                    className="absolute inset-0 z-[1]"
                  />

                  <button
                    type="button"
                    aria-label={
                      wished
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    onClick={(e) => handleWishlist(e, product.id)}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2EC]/85 text-[#5E2C36] backdrop-blur-sm transition-colors hover:text-[#A6757B]"
                  >
                    <Heart
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      fill={wished ? "#A6757B" : "none"}
                    />
                  </button>

                  {product.badge && (
                    <span
                      className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] ${
                        badgeStyles[product.badge] ??
                        "bg-[#EFE5D8] text-[#5E2C36]"
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(product, {
                        quantity: 1,
                        selectedMetal: product.metals[0],
                        selectedSize: product.sizes[0],
                      });
                    }}
                    className="absolute inset-x-0 bottom-0 z-10 translate-y-full bg-[#5E2C36] py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-transform duration-300 ease-out group-hover:translate-y-0"
                  >
                    Quick Add
                  </button>
                </div>

                <div className="mt-5">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2A1E20]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-[#A6757B]"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.15em] text-[#2A1E20]/55">
                    {product.metal}
                  </p>
                  <p className="mt-2 text-sm text-[#5E2C36]">{product.price}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}