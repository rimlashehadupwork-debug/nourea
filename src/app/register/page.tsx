"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useStore } from "@/context/StoreContext";

export default function RegisterPage() {
  const router = useRouter();
  const { signIn } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "");
    const phone = String(data.get("phone") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const supabase = createClient();
    const { data: result, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name, phone },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    signIn({ name: name || email.split("@")[0] || "Collector", email });
    router.push("/account");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F2EC] px-6 py-16">
      <div className="w-full max-w-md border border-[#C89D54]/60 bg-[#EFE5D8] px-8 py-12 shadow-sm sm:px-12">
        <div className="text-center">
          <Link
            href="/"
            className="font-serif text-lg tracking-[0.35em] text-[#5E2C36]"
          >
            NOURAÉ
          </Link>
          <h1 className="mt-8 font-serif text-3xl text-[#5E2C36] md:text-4xl">
            Join the Nouraé Circle
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#2A1E20]/65">
            Create an account for private previews and order updates.
          </p>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-6 border border-[#A6757B] bg-[#A6757B]/10 px-4 py-3 text-sm text-[#5E2C36]"
          >
            {error}
          </p>
        )}

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="For order updates"
              className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-3 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                placeholder="At least 6 characters"
                className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-3 pr-11 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5E2C36] transition-colors hover:text-[#A6757B]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full bg-[#5E2C36] py-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441] disabled:opacity-60"
          >
            {loading ? "Creating Account…" : "Create Account"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#2A1E20]/65">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-[#5E2C36] underline-offset-4 hover:text-[#A6757B] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}