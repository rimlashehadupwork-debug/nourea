"use client";

import { useState, type FormEvent } from "react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.2h2.5l.4-2.9h-2.9V9.1c0-.84.23-1.41 1.44-1.41h1.53V5.1c-.27-.04-1.18-.11-2.24-.11-2.22 0-3.74 1.35-3.74 3.83v2.08H8.4v2.9h2.54V21h2.56Z" />
    </svg>
  );
}

function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.79-.01-1.74.2-2.6l1.27-5.38s-.32-.64-.32-1.59c0-1.49.86-2.6 1.94-2.6.91 0 1.35.68 1.35 1.5 0 .91-.58 2.28-.88 3.55-.25 1.06.53 1.92 1.57 1.92 1.88 0 3.14-2.4 3.14-5.24 0-2.16-1.46-3.78-4.11-3.78-3 0-4.87 2.24-4.87 4.74 0 .86.25 1.55.65 2.05.19.22.22.31.15.57l-.21.86c-.07.27-.28.37-.52.27-1.29-.53-1.9-1.96-1.9-3.57 0-2.66 2.24-5.86 6.7-5.86 3.58 0 5.93 2.59 5.93 5.37 0 3.68-2.05 6.44-5.07 6.44-1.01 0-1.97-.55-2.3-1.18l-.62 2.42c-.23.86-.66 1.74-1.06 2.42A10 10 0 1 0 12 2Z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.6a7.6 7.6 0 0 1-3.5-1v5.9a5.6 5.6 0 1 1-4.8-5.5v2.7a2.9 2.9 0 1 0 2.1 2.8V3h2.7Z" />
    </svg>
  );
}

const SHOP_LINKS = [
  "All Jewelry",
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Bridal",
];

const CARE_LINKS = [
  "Sizing Guide",
  "Jewelry Care",
  "Shipping & Returns",
  "Contact Us",
];

const SOCIALS = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "Pinterest", Icon: PinterestIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "TikTok", Icon: TikTokIcon },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#5E2C36] px-6 pt-20 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-serif text-2xl tracking-[0.35em] text-[#F7F2EC]">
              NOURAÉ
            </span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#F7F2EC]/70">
              Fine jewelry in soft gold, champagne, and rose tones — crafted for
              meaningful moments.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {SOCIALS.map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-[#F7F2EC]/75 transition-colors hover:text-[#C89D54]"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#C89D54]">
              Shop
            </h3>
            <ul className="mt-5 space-y-3">
              {SHOP_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-[#F7F2EC]/75 transition-colors hover:text-[#F7F2EC]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#C89D54]">
              Client Care
            </h3>
            <ul className="mt-5 space-y-3">
              {CARE_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-[#F7F2EC]/75 transition-colors hover:text-[#F7F2EC]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#C89D54]">
              Join the Nouraé Circle
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-[#F7F2EC]/70">
              Private previews, new collections, and notes from the atelier.
            </p>
            {subscribed ? (
              <p className="mt-5 border border-[#C89D54]/60 px-4 py-3 text-sm text-[#F7F2EC]">
                Welcome to the Nouraé Circle. Thank you for joining.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full border border-[#F7F2EC]/50 bg-transparent px-4 py-3 text-sm text-[#F7F2EC] placeholder:text-[#F7F2EC]/50 focus:border-[#C89D54] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#C89D54] px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#2A1E20] transition-colors hover:bg-[#d4b499]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-[#F7F2EC]/15 py-7 text-xs text-[#F7F2EC]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nouraé Fine Jewelry</p>
          <p>Visa · Mastercard · Amex · Insured Worldwide Delivery</p>
        </div>
      </div>
    </footer>
  );
}