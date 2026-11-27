"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/nouraeData";

export default function CategoryStrip() {
  return (
    <section className="bg-[#F7F2EC] px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const isCustom = category.slug === "custom-jewelry";
            return (
              <Link
                key={category.id}
                href={`/collections/${category.slug}`}
                className="group flex flex-col items-center"
              >
                <div
                  className={`relative aspect-square w-full overflow-hidden rounded-2xl bg-[#EFE5D8] ${
                    isCustom
                      ? "ring-2 ring-[#A6757B] ring-offset-2 ring-offset-[#F7F2EC]"
                      : ""
                  }`}
                >
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {isCustom && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#A6757B] px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-[#F7F2EC]">
                      Bespoke
                    </span>
                  )}
                </div>
                <span className="mt-4 text-center font-serif text-lg tracking-wide text-[#2A1E20]">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}