"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Model wearing delicate gold jewelry in soft natural light"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#5E2C36]/85 via-[#5E2C36]/45 to-transparent" />

      <div className="relative mx-auto flex h-full max-w-[1400px] items-center px-6 lg:px-10">
        <div className="max-w-xl">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#C89D54]">
            The Art of Quiet Luxury
          </p>

          <h1 className="mt-6 font-serif text-5xl leading-tight text-[#F7F2EC] md:text-7xl">
            Delicate Pieces for Meaningful Moments
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#F7F2EC]/90 md:text-lg">
            Hand-finished fine jewelry crafted in soft gold, champagne, and rose
            tones.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/collections/all"
              className="inline-flex items-center justify-center bg-[#C89D54] px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2A1E20] transition-colors duration-300 hover:bg-[#d4b499]"
            >
              Explore Collection
            </Link>
            <Link
              href="/#story"
              className="inline-flex items-center justify-center border border-[#F7F2EC]/60 px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors duration-300 hover:border-[#F7F2EC] hover:bg-[#F7F2EC]/10"
            >
              Our Craftsmanship
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}