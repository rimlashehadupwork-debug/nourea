"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { featuredProducts } from "@/data/nouraeData";
import { useStore } from "@/context/StoreContext";

export default function WishlistPage() {
  const { wishlistIds, toggleWishlist } = useStore();
  const items = featuredProducts.filter((p) => wishlistIds.includes(p.id));

  return (
    <main className="min-h-screen bg-[#F7F2EC] px-6 py-16 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.35em] text-[#5E2C36]"
          >
            NOURAÉ
          </Link>
          <p className="mt-8 text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#A6757B]">
            Saved Pieces
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[#5E2C36] md:text-5xl">
            Your Wishlist
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 border border-[#D4B499]/60 bg-[#EFE5D8] px-8 py-20 text-center">
            <Heart
              className="mx-auto h-8 w-8 text-[#C89D54]"
              strokeWidth={1.25}
            />
            <p className="mt-5 font-serif text-2xl text-[#5E2C36]">
              Nothing saved yet
            </p>
            <p className="mt-2 text-sm text-[#2A1E20]/65">
              Tap the heart on any piece to keep it here.
            </p>
            <Link
              href="/collections/all"
              className="mt-7 inline-block bg-[#5E2C36] px-8 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
            >
              Continue Exploring
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <article key={product.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EFE5D8]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <Link
                    href={`/products/${product.slug}`}
                    aria-label={`View ${product.name}`}
                    className="absolute inset-0 z-[1]"
                  />
                  <button
                    type="button"
                    aria-label={`Remove ${product.name} from wishlist`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2EC]/85 text-[#A6757B] backdrop-blur-sm transition-colors hover:text-[#5E2C36]"
                  >
                    <Heart
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      fill="#A6757B"
                    />
                  </button>
                </div>
                <div className="mt-5">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2A1E20]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-[#A6757B]"
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.15em] text-[#2A1E20]/55">
                    {product.metal}
                  </p>
                  <p className="mt-2 text-sm text-[#5E2C36]">
                    {product.price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}