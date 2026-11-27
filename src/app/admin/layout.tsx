"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Package,
  PlusCircle,
  Receipt,
  Users,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const ADMIN_EMAIL = (
  process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "admin@nourae.com"
).toLowerCase();

const NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Add New Product", href: "/admin/products/new", icon: PlusCircle },
  { label: "Orders", href: "/admin/orders", icon: Receipt },
  { label: "Customers", href: "/admin/customers", icon: Users },
];

const TITLES: Record<string, string> = {
  "/admin": "Overview",
  "/admin/products": "Products",
  "/admin/products/new": "Add New Product",
  "/admin/orders": "Orders",
  "/admin/customers": "Customers",
};

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  if (href === "/admin/products/new")
    return pathname === "/admin/products/new";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, hydrated } = useStore();

  const authorized =
    !!user && user.email.toLowerCase() === ADMIN_EMAIL;

  useEffect(() => {
    if (!hydrated) return;
    if (!authorized) router.replace("/login");
  }, [hydrated, authorized, router]);

  if (!hydrated || !authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F2EC]">
        <p className="font-serif text-lg text-[#5E2C36]">Redirecting…</p>
      </div>
    );
  }

  const title = TITLES[pathname] ?? "Admin";

  const handleSignOut = () => {
    signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-[#F7F2EC]">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#5E2C36] px-5 py-7 text-[#F7F2EC]">
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.3em] text-[#F7F2EC]"
        >
          NOURAÉ
        </Link>
        <p className="mt-1 text-[0.55rem] uppercase tracking-[0.35em] text-[#C89D54]">
          Admin Studio
        </p>

        <nav className="mt-10 flex flex-1 flex-col gap-1.5">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.15em] transition-colors ${
                  active
                    ? "bg-[#C89D54]/20 text-[#C89D54]"
                    : "text-[#F7F2EC]/75 hover:bg-[#F7F2EC]/10 hover:text-[#F7F2EC]"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                {label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/"
          className="mt-6 flex items-center gap-2 border-t border-[#F7F2EC]/15 pt-5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-[#C89D54] transition-colors hover:text-[#F7F2EC]"
        >
          View Live Store
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </aside>

      <div className="ml-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#D4B499]/50 bg-[#F7F2EC]/95 px-8 backdrop-blur-md">
          <div>
            <p className="text-[0.55rem] uppercase tracking-[0.35em] text-[#A6757B]">
              Nouraé Admin Studio
            </p>
            <h1 className="mt-1 font-serif text-xl text-[#5E2C36]">
              {title}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="flex items-center gap-2 border border-[#C89D54]/60 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#5E2C36] transition-colors hover:bg-[#5E2C36] hover:text-[#F7F2EC]"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.5} />
            Sign Out
          </button>
        </header>

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}