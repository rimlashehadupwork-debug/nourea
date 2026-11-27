"use client";

import Image from "next/image";
import Link from "next/link";

export default function BrandStory() {
  return (
    <section
      id="story"
      className="grid grid-cols-1 items-stretch bg-[#EFE5D8] lg:grid-cols-2"
    >
      <div className="relative min-h-[420px] w-full lg:min-h-full">
        <Image
          src="/images/story.jpg"
          alt="Signature Burgundy velvet jewelry box with delicate gold pieces in a soft-lit studio"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex items-center px-6 py-20 lg:px-16 lg:py-28">
        <div className="max-w-lg">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#A6757B]">
            The Nouraé Story
          </p>

          <h2 className="mt-6 font-serif text-4xl leading-tight text-[#5E2C36] md:text-5xl">
            Crafted with Quiet Elegance
          </h2>

          <p className="mt-6 text-base leading-relaxed text-[#2A1E20]/80">
            Nouraé begins with a simple belief: the pieces we wear closest should
            hold meaning. Each design is drawn in soft gold, champagne, and rose
            tones, then hand-finished by artisans who value restraint over
            excess.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#2A1E20]/80">
            We favour timeless silhouettes and honest materials, creating jewelry
            that settles into your life and grows more personal with every
            passing year.
          </p>

          <Link
            href="/collections/all"
            className="mt-10 inline-flex items-center justify-center border border-[#5E2C36] px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#5E2C36] transition-colors duration-300 hover:bg-[#5E2C36] hover:text-[#F7F2EC]"
          >
            Discover Our Craft →
          </Link>
        </div>
      </div>
    </section>
  );
}