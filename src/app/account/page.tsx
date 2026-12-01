"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useStore } from "@/context/StoreContext";
import { featuredProducts } from "@/data/nouraeData";

type Profile = {
  name: string;
  email: string;
  phone?: string;
};

type OrderRow = {
  id: string;
  total: number;
  status: string;
  payment: string;
  date: string;
};

const money = (amount: number) => `Rs. ${amount.toLocaleString("en-PK")}`;

export default function AccountPage() {
  const router = useRouter();
  const { wishlistIds, signOut: signOutContext } = useStore();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    supabase.auth.getUser().then(async ({ data }) => {
      if (!active) return;
      if (!data.user) {
        router.replace("/login");
        return;
      }
      const meta = data.user.user_metadata ?? {};
      const nextProfile: Profile = {
        name: (meta.full_name as string) || data.user.email?.split("@")[0] || "Collector",
        email: data.user.email ?? "",
        phone: (meta.phone as string) || undefined,
      };
      setProfile(nextProfile);

      const { data: orderRows } = await supabase
        .from("orders")
        .select("id, total, status, payment, date")
        .eq("email", nextProfile.email)
        .order("date", { ascending: false });

      if (active) {
        setOrders((orderRows as OrderRow[]) ?? []);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [router]);

  const wishlist = featuredProducts.filter((p) => wishlistIds.includes(p.id));

  const handleSignOut = async () => {
    await createClient().auth.signOut();
    signOutContext();
    router.push("/login");
  };

  if (loading || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F2EC]">
        <p className="font-serif text-lg text-[#5E2C36]">Loading…</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F2EC] px-6 py-16 lg:px-10">
      <div className="mx-auto max-w-[1200px] space-y-8">
        {/* Profile header */}
        <div className="flex flex-col gap-4 border border-[#C89D54]/50 bg-[#EFE5D8] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="font-serif text-lg tracking-[0.35em] text-[#5E2C36]"
            >
              NOURAÉ
            </Link>
            <h1 className="mt-4 font-serif text-3xl text-[#5E2C36]">
              {profile.name}
            </h1>
            <p className="mt-1 text-sm text-[#2A1E20]/65">{profile.email}</p>
            {profile.phone && (
              <p className="text-sm text-[#2A1E20]/65">{profile.phone}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 self-start border border-[#5E2C36] px-5 py-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#5E2C36] transition-colors hover:bg-[#5E2C36] hover:text-[#F7F2EC]"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.5} />
            Sign Out
          </button>
        </div>

        {/* Wishlist */}
        <section>
          <h2 className="font-serif text-xl text-[#5E2C36]">Saved Pieces</h2>
          {wishlist.length === 0 ? (
            <p className="mt-4 border border-[#D4B499]/60 bg-[#EFE5D8] px-6 py-10 text-center text-sm text-[#2A1E20]/60">
              Nothing saved yet. Tap the heart on any piece to keep it here.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {wishlist.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EFE5D8]">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#2A1E20]">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#5E2C36]">{product.price}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Past orders */}
        <section>
          <h2 className="font-serif text-xl text-[#5E2C36]">Past Orders</h2>
          <div className="mt-5 border border-[#C89D54]/50 bg-[#EFE5D8]">
            {orders.length === 0 ? (
              <p className="px-6 py-12 text-center text-sm text-[#2A1E20]/60">
                No orders yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <thead>
                    <tr className="border-b border-[#D4B499]/60 text-[0.55rem] uppercase tracking-[0.18em] text-[#2A1E20]/50">
                      <th className="px-6 py-3 font-medium">Order</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Total</th>
                      <th className="px-4 py-3 font-medium">Payment</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4B499]/50">
                    {orders.map((order) => (
                      <tr key={order.id} className="text-sm text-[#2A1E20]">
                        <td className="px-6 py-4 font-medium text-[#5E2C36]">
                          {order.id}
                        </td>
                        <td className="px-4 py-4 text-[#2A1E20]/70">
                          {order.date}
                        </td>
                        <td className="px-4 py-4">{money(order.total)}</td>
                        <td className="px-4 py-4 text-xs uppercase tracking-[0.12em] text-[#2A1E20]/70">
                          {order.payment}
                        </td>
                        <td className="px-4 py-4">
                          <span className="rounded-full bg-[#C89D54] px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-[#2A1E20]">
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}