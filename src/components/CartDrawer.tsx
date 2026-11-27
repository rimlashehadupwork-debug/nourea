"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const parsePrice = (price: string) =>
  Number(price.replace(/[^0-9]/g, "")) || 0;

const formatPrice = (amount: number) =>
  `Rs. ${amount.toLocaleString("en-PK")}`;

const lineId = (productId: string, metal: string, size: string) =>
  `${productId}::${metal}::${size}`;

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    cartCount,
    cartSubtotal,
  } = useStore();

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${
        isCartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-[#2A1E20]/50 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#F7F2EC] shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between bg-[#5E2C36] px-6 py-5 text-[#F7F2EC]">
          <h2 className="font-serif text-xl tracking-wide">
            Your Shopping Bag
            {cartCount > 0 && (
              <span className="ml-2 text-sm text-[#F7F2EC]/70">
                ({cartCount})
              </span>
            )}
          </h2>
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={closeCart}
            className="text-[#F7F2EC]/80 transition-colors hover:text-[#C89D54]"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </header>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-serif text-2xl text-[#5E2C36]">
              Your bag is empty
            </p>
            <p className="mt-3 text-sm text-[#2A1E20]/60">
              Discover delicate pieces made for meaningful moments.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="mt-8 bg-[#5E2C36] px-8 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
            >
              Continue Exploring
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-[#D4B499]/40 overflow-y-auto px-6">
              {cart.map((item) => {
                const id = lineId(
                  item.product.id,
                  item.selectedMetal,
                  item.selectedSize,
                );
                const linePrice =
                  parsePrice(item.product.price) * item.quantity;
                return (
                  <li key={id} className="flex gap-4 py-5">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EFE5D8]">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#2A1E20]">
                          {item.product.name}
                        </h3>
                        <span className="whitespace-nowrap text-sm text-[#5E2C36]">
                          {formatPrice(linePrice)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#2A1E20]/55">
                        {item.selectedMetal}
                        {item.selectedSize ? ` · ${item.selectedSize}` : ""}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center border border-[#D4B499]/70">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(id, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center text-[#5E2C36] transition-colors hover:bg-[#EFE5D8]"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                          <span className="w-8 text-center text-sm text-[#2A1E20]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(id, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center text-[#5E2C36] transition-colors hover:bg-[#EFE5D8]"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(id)}
                          className="text-[0.65rem] uppercase tracking-[0.15em] text-[#A6757B] underline-offset-4 transition-colors hover:text-[#5E2C36] hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-[#D4B499]/50 bg-[#F7F2EC] px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.15em] text-[#2A1E20]">
                  Subtotal
                </span>
                <span className="font-serif text-lg text-[#5E2C36]">
                  {cartSubtotal}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#2A1E20]/55">
                Complimentary insured shipping on every order.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="mt-4 block w-full bg-[#5E2C36] py-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
              >
                Proceed to Checkout
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}