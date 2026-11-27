"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { occasions } from "@/data/nouraeData";

const SUBTITLES: Record<string, string> = {
  "bridal-edit": "For the moments you'll remember forever",
  "everyday-elegance": "Quiet luxury for every day",
  "festive-grace": "Celebrations, illuminated",
  gifting: "Thoughtful pieces, beautifully given",
};

export default function ShopByOccasion() {
  return (
    <section className="bg-[#F7F2EC] px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-serif text-4xl text-[#5E2C36] md:text-5xl">
            Curated for Every Moment
          </h2>
          <Link
            href="/collections/all"
            className="group inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#5E2C36] transition-colors hover:text-[#A6757B]"
          >
            View All Collections
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {occasions.map((occasion) => (
            <Link
              key={occasion.slug}
              href={`/collections/${occasion.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-t-full bg-[#EFE5D8]"
            >
              <Image
                src={occasion.image}
                alt={occasion.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#5E2C36]/85 via-[#5E2C36]/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-7 text-center">
                <h3 className="font-serif text-xl text-[#F7F2EC] md:text-2xl">
                  {occasion.title}
                </h3>
                <p className="mt-1.5 text-[0.7rem] leading-snug text-[#F7F2EC]/85">
                  {SUBTITLES[occasion.slug]}
                </p>
                <span className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#C89D54] text-[#2A1E20] transition-transform duration-300 group-hover:translate-y-1">
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}