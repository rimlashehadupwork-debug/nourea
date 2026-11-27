"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, LogOut, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { label: "Collections", href: "/collections/all" },
  { label: "Rings", href: "/collections/rings" },
  { label: "Necklaces", href: "/collections/necklaces" },
  { label: "Earrings", href: "/collections/earrings" },
  { label: "Our Story", href: "/#story" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { cartCount, openCart, openSearch, user, signOut } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const tone = scrolled ? "text-burgundy" : "text-ivory";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-champagne/40 bg-ivory/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className={`mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 transition-colors duration-500 lg:px-10 ${tone}`}
      >
        {/* Left: wordmark */}
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-[0.35em] lg:text-[1.7rem]">
            NOURAÉ
          </span>
          <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.4em] opacity-80">
            Fine Jewelry
          </span>
        </Link>

        {/* Center: links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="group relative text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300 hover:text-dusty-rose"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-dusty-rose transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: actions */}
        <div className="flex items-center gap-5">
          <button
            type="button"
            aria-label="Search"
            onClick={openSearch}
            className="transition-colors duration-300 hover:text-dusty-rose"
          >
            <Search className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
          </button>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="hidden transition-colors duration-300 hover:text-dusty-rose sm:block"
          >
            <Heart className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
          </Link>

          <button
            type="button"
            aria-label={`Shopping bag, ${cartCount} items`}
            onClick={openCart}
            className="relative transition-colors duration-300 hover:text-dusty-rose"
          >
            <ShoppingBag
              className="h-[1.15rem] w-[1.15rem]"
              strokeWidth={1.5}
            />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[0.6rem] font-medium leading-none text-ivory">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="relative">
              <button
                type="button"
                aria-label="Account"
                onClick={() => setAccountOpen((v) => !v)}
                className="flex items-center gap-2 transition-colors duration-300 hover:text-dusty-rose"
              >
                <User className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
                <span className="hidden text-[0.7rem] font-medium uppercase tracking-[0.15em] sm:inline">
                  {user.name.split(" ")[0]}
                </span>
              </button>
              {accountOpen && (
                <div className="absolute right-0 top-full mt-3 w-48 border border-champagne/50 bg-ivory p-2 text-ink shadow-lg">
                  <p className="px-3 py-2 text-xs text-ink/60">
                    {user.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      signOut();
                      setAccountOpen(false);
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-[0.7rem] font-medium uppercase tracking-[0.15em] text-burgundy transition-colors hover:bg-champagne/30 hover:text-dusty-rose"
                  >
                    <LogOut className="h-4 w-4" strokeWidth={1.5} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              aria-label="Sign in"
              className="transition-colors duration-300 hover:text-dusty-rose"
            >
              <User className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
            </Link>
          )}

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="transition-colors duration-300 hover:text-dusty-rose lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-ivory px-8 py-7 text-ink shadow-xl transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="font-serif text-xl tracking-[0.35em]"
            >
              NOURAÉ
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="text-burgundy transition-colors hover:text-dusty-rose"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <ul className="mt-12 flex flex-col gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="font-serif text-lg tracking-wide text-burgundy transition-colors hover:text-dusty-rose"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/wishlist"
            onClick={() => setDrawerOpen(false)}
            className="mt-8 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#A6757B]"
          >
            Wishlist
          </Link>

          <p className="mt-auto text-[0.6rem] uppercase tracking-[0.4em] text-champagne">
            Fine Jewelry
          </p>
        </div>
      </div>
    </header>
  );
}