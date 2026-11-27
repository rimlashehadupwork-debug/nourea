"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart } from "lucide-react";
import { featuredProducts, type Metal } from "@/data/nouraeData";
import { useStore } from "@/context/StoreContext";

const METALS: { name: Metal; swatch: string }[] = [
  { name: "18k Soft Gold", swatch: "#C89D54" },
  { name: "Rose Gold", swatch: "#D9A5A0" },
  { name: "Champagne Vermeil", swatch: "#E7DCC2" },
];

const RING_SIZES = ["5", "6", "7", "8", "9"];
const BRACELET_SIZES = ["S", "M", "L"];

const ACCORDIONS = [
  {
    title: "Product Details",
    body: "Hand-finished in our atelier from hallmarked 18k gold and authentic gemstones. Each piece is individually inspected for finish and quality before it reaches you.",
  },
  {
    title: "Care Instructions",
    body: "Avoid contact with perfume, water, and harsh chemicals. Wipe gently with a soft, dry cloth and store separately in the provided keepsake box to preserve its lustre.",
  },
  {
    title: "Shipping & Packaging",
    body: "Complimentary insured delivery with tracked shipping nationwide and internationally. Every order arrives in our signature Burgundy velvet keepsake box.",
  },
];

export default function ProductView({ slug }: { slug: string }) {
  const product = featuredProducts.find((p) => p.slug === slug);

  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [metal, setMetal] = useState<Metal>(product?.metal ?? "18k Soft Gold");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  if (!product) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F7F2EC] px-6 text-center">
        <h1 className="font-serif text-3xl text-[#5E2C36]">Piece not found</h1>
        <Link
          href="/collections/all"
          className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#A6757B] hover:text-[#5E2C36]"
        >
          Continue Exploring
        </Link>
      </main>
    );
  }

  const isBracelet = product.category === "bracelets";
  const sizes = isBracelet ? BRACELET_SIZES : RING_SIZES;
  const wished = isWishlisted(product.id);

  return (
    <main className="bg-[#F7F2EC] px-6 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#EFE5D8]">
            <Image
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-[#A6757B] px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-[#F7F2EC]">
                {product.badge}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`relative h-20 w-16 overflow-hidden rounded-lg bg-[#EFE5D8] ring-2 transition ${
                    activeImage === index
                      ? "ring-[#C89D54]"
                      : "ring-transparent hover:ring-[#D4B499]"
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-6">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.4em] text-[#A6757B]">
            {product.metal}
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[#5E2C36] md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl text-[#5E2C36]">{product.price}</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#2A1E20]/70">
            {product.description}
          </p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#2A1E20]/60">
              Metal Finish
            </p>
            <div className="mt-3 flex items-center gap-3">
              {METALS.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  onClick={() => setMetal(option.name)}
                  aria-label={option.name}
                  title={option.name}
                  className={`h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-[#F7F2EC] transition ${
                    metal === option.name
                      ? "ring-[#5E2C36]"
                      : "ring-transparent hover:ring-[#D4B499]"
                  }`}
                  style={{ backgroundColor: option.swatch }}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-[#2A1E20]/55">{metal}</p>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#2A1E20]/60">
              {isBracelet ? "Bracelet Size" : "Ring Size"}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  className={`h-10 min-w-10 border px-3 text-sm transition ${
                    size === option
                      ? "border-[#5E2C36] bg-[#5E2C36] text-[#F7F2EC]"
                      : "border-[#D4B499]/70 text-[#5E2C36] hover:border-[#A6757B]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-[#D4B499]/70">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-12 w-10 items-center justify-center text-[#5E2C36] hover:bg-[#EFE5D8]"
              >
                −
              </button>
              <span className="w-8 text-center text-[#2A1E20]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-12 w-10 items-center justify-center text-[#5E2C36] hover:bg-[#EFE5D8]"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                addToCart(product, {
                  quantity,
                  selectedMetal: metal,
                  selectedSize: size,
                })
              }
              className="flex-1 bg-[#5E2C36] py-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
            >
              Add to Bag
            </button>

            <button
              type="button"
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => toggleWishlist(product.id)}
              className="flex h-12 w-12 items-center justify-center border border-[#D4B499]/70 text-[#5E2C36] transition-colors hover:border-[#A6757B] hover:text-[#A6757B]"
            >
              <Heart
                className="h-5 w-5"
                strokeWidth={1.5}
                fill={wished ? "#A6757B" : "none"}
              />
            </button>
          </div>

          <div className="mt-10 divide-y divide-[#D4B499]/50 border-y border-[#D4B499]/50">
            {ACCORDIONS.map((item, index) => (
              <div key={item.title}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === index ? null : index)
                  }
                  className="flex w-full items-center justify-between py-4 text-left"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.15em] text-[#2A1E20]">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#5E2C36] transition-transform duration-300 ${
                      openAccordion === index ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    openAccordion === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden pb-4 text-sm leading-relaxed text-[#2A1E20]/70">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}