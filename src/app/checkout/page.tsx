"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery" },
  { id: "bank", label: "Bank Transfer" },
  { id: "card", label: "Card Payment" },
];

export default function CheckoutPage() {
  const { cart, cartCount, cartSubtotal, closeCart } = useStore();
  const [payment, setPayment] = useState("cod");
  const [placed, setPlaced] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPlaced(true);
    closeCart();
  };

  if (placed) {
    return (
      <main className="flex min-h-[80vh] flex-col items-center justify-center bg-[#F7F2EC] px-6 text-center">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#C89D54]">
          Order Confirmed
        </p>
        <h1 className="mt-5 font-serif text-4xl text-[#5E2C36] md:text-5xl">
          Thank You
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#2A1E20]/70">
          Your order has been placed. A confirmation has been sent to your
          email, and your pieces will be hand-finished and dispatched in our
          signature Burgundy keepsake box.
        </p>
        <Link
          href="/collections/all"
          className="mt-8 bg-[#5E2C36] px-9 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
        >
          Continue Exploring
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#F7F2EC] px-6 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.45em] text-[#A6757B]">
            Secure Checkout
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[#5E2C36] md:text-5xl">
            Checkout
          </h1>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Form */}
          <form onSubmit={onSubmit} className="space-y-8">
            <div>
              <h2 className="font-serif text-xl text-[#5E2C36]">
                Contact & Shipping
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  name="phone"
                  placeholder="Phone"
                  className="w-full border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
                />
                <input
                  required
                  name="city"
                  placeholder="City"
                  className="w-full border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
                />
                <input
                  required
                  name="address"
                  placeholder="Street Address"
                  className="w-full border border-[#D4B499]/70 bg-transparent px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none sm:col-span-2"
                />
              </div>
            </div>

            <div>
              <h2 className="font-serif text-xl text-[#5E2C36]">
                Payment Method
              </h2>
              <div className="mt-5 space-y-3">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPayment(method.id)}
                    className={`flex w-full items-center justify-between border px-4 py-3.5 text-left text-sm transition ${
                      payment === method.id
                        ? "border-[#5E2C36] bg-[#EFE5D8] text-[#5E2C36]"
                        : "border-[#D4B499]/70 text-[#2A1E20]/70 hover:border-[#A6757B]"
                    }`}
                  >
                    {method.label}
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        payment === method.id
                          ? "border-[#5E2C36]"
                          : "border-[#D4B499]"
                      }`}
                    >
                      {payment === method.id && (
                        <span className="h-2 w-2 rounded-full bg-[#5E2C36]" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="w-full bg-[#5E2C36] py-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Place Order
            </button>
          </form>

          {/* Order summary */}
          <aside className="bg-[#EFE5D8] p-7">
            <h2 className="font-serif text-xl text-[#5E2C36]">
              Order Summary
            </h2>

            {cart.length === 0 ? (
              <div className="mt-8 text-center">
                <p className="text-sm text-[#2A1E20]/60">
                  Your bag is empty.
                </p>
                <Link
                  href="/collections/all"
                  className="mt-4 inline-block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B] hover:text-[#5E2C36]"
                >
                  Continue Exploring
                </Link>
              </div>
            ) : (
              <>
                <ul className="mt-6 space-y-4">
                  {cart.map((item) => (
                    <li
                      key={`${item.product.id}-${item.selectedMetal}-${item.selectedSize}`}
                      className="flex items-center gap-4"
                    >
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-[#F7F2EC]">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#2A1E20]">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-[#2A1E20]/55">
                          {item.selectedMetal}
                          {item.selectedSize ? ` · ${item.selectedSize}` : ""}{" "}
                          · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm text-[#5E2C36]">
                        {item.product.price}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-[#D4B499]/60 pt-5">
                  <span className="text-sm uppercase tracking-[0.15em] text-[#2A1E20]">
                    Subtotal ({cartCount} items)
                  </span>
                  <span className="font-serif text-lg text-[#5E2C36]">
                    {cartSubtotal}
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#2A1E20]/55">
                  Complimentary insured shipping included.
                </p>
              </>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}