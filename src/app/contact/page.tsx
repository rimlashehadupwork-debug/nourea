"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#F7F2EC] px-6 py-16 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.35em] text-[#5E2C36]"
          >
            NOURAÉ
          </Link>
          <p className="mt-8 text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#A6757B]">
            Client Care
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[#5E2C36] md:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#2A1E20]/70">
            Our atelier is here to help with sizing, care, and bespoke requests.
            We reply within one business day.
          </p>
        </div>

        {sent ? (
          <div className="mt-12 border border-[#D4B499]/60 bg-[#EFE5D8] px-8 py-14 text-center">
            <h2 className="font-serif text-2xl text-[#5E2C36]">
              Thank You
            </h2>
            <p className="mt-3 text-sm text-[#2A1E20]/70">
              Your message has been received. A member of the Nouraé team will
              be in touch shortly.
            </p>
            <Link
              href="/collections/all"
              className="mt-7 inline-block bg-[#5E2C36] px-8 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
            >
              Continue Exploring
            </Link>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <input
              required
              name="name"
              placeholder="Full Name"
              className="w-full border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Email"
              className="w-full border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
            <input
              required
              name="subject"
              placeholder="Subject"
              className="w-full border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none sm:col-span-2"
            />
            <textarea
              required
              name="message"
              rows={5}
              placeholder="How can we help?"
              className="w-full resize-none border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none sm:col-span-2"
            />
            <button
              type="submit"
              className="bg-[#5E2C36] px-8 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441] sm:col-span-2"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </main>
  );
}