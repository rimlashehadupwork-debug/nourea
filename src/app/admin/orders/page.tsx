"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import {
  ORDER_STATUSES,
  isSupabaseConfigured,
  listOrders,
  updateOrderStatus,
  type AdminOrder,
  type OrderStatus,
} from "@/lib/adminOrders";

const TABS = ["All", ...ORDER_STATUSES];

const STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: "bg-[#A6757B] text-[#F7F2EC]",
  Confirmed: "bg-[#C89D54] text-[#2A1E20]",
  Shipped: "bg-[#EFE5D8] text-[#5E2C36]",
  Delivered: "bg-[#5E2C36] text-[#F7F2EC]",
  Cancelled: "bg-[#2A1E20]/70 text-[#F7F2EC]",
};

const money = (amount: number) => `Rs. ${amount.toLocaleString("en-PK")}`;

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    listOrders().then((data) => {
      if (active) {
        setOrders(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(
    () =>
      tab === "All" ? orders : orders.filter((o) => o.status === tab),
    [orders, tab],
  );

  const selected = orders.find((o) => o.id === selectedId) ?? null;

  const changeStatus = async (id: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o)),
    );
    try {
      await updateOrderStatus(id, status);
    } catch (error) {
      console.warn(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl text-[#5E2C36]">Orders</h1>
          <p className="mt-1 text-xs text-[#2A1E20]/55">
            {isSupabaseConfigured
              ? "Connected to Supabase"
              : "Preview mode — using local fallback data"}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full border px-4 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.15em] transition-colors ${
              tab === t
                ? "border-[#5E2C36] bg-[#5E2C36] text-[#F7F2EC]"
                : "border-[#D4B499]/70 text-[#5E2C36] hover:border-[#A6757B] hover:text-[#A6757B]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="border border-[#C89D54]/50 bg-[#EFE5D8]">
        {loading ? (
          <p className="px-6 py-16 text-center text-sm text-[#2A1E20]/55">
            Loading orders…
          </p>
        ) : filtered.length === 0 ? (
          <p className="px-6 py-16 text-center font-serif text-xl text-[#5E2C36]">
            No orders in this view.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead>
                <tr className="border-b border-[#D4B499]/60 text-[0.55rem] uppercase tracking-[0.18em] text-[#2A1E20]/50">
                  <th className="px-6 py-3 font-medium">Order</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Items</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4B499]/50">
                {filtered.map((order) => (
                  <tr key={order.id} className="text-sm text-[#2A1E20]">
                    <td className="px-6 py-4 font-medium text-[#5E2C36]">
                      {order.id}
                    </td>
                    <td className="px-4 py-4">
                      <span className="block">{order.customer}</span>
                      <span className="text-xs text-[#2A1E20]/55">
                        {order.city}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {order.items.reduce((sum, i) => sum + i.quantity, 0)}
                    </td>
                    <td className="px-4 py-4">{money(order.total)}</td>
                    <td className="px-4 py-4 text-xs uppercase tracking-[0.12em] text-[#2A1E20]/70">
                      {order.payment}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] ${STATUS_STYLES[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(order.id)}
                        className="text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-[#5E2C36] underline-offset-4 hover:text-[#A6757B] hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Slide-over details */}
      <div
        className={`fixed inset-0 z-[70] ${
          selected ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!selected}
      >
        <div
          onClick={() => setSelectedId(null)}
          className={`absolute inset-0 bg-[#2A1E20]/50 backdrop-blur-sm transition-opacity duration-300 ${
            selected ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#F7F2EC] shadow-2xl transition-transform duration-300 ease-out ${
            selected ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {selected && (
            <>
              <header className="flex items-center justify-between bg-[#5E2C36] px-6 py-5 text-[#F7F2EC]">
                <div>
                  <p className="text-[0.55rem] uppercase tracking-[0.3em] text-[#C89D54]">
                    Order
                  </p>
                  <h2 className="font-serif text-xl">{selected.id}</h2>
                </div>
                <button
                  type="button"
                  aria-label="Close order details"
                  onClick={() => setSelectedId(null)}
                  className="text-[#F7F2EC]/80 transition-colors hover:text-[#C89D54]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </header>

              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <section>
                  <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]">
                    Customer & Shipping
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#2A1E20]">
                    {selected.customer}
                  </p>
                  <p className="text-sm text-[#2A1E20]/70">
                    {selected.address}
                  </p>
                  <p className="text-sm text-[#2A1E20]/70">
                    {selected.city}
                  </p>
                  <p className="mt-1 text-sm text-[#2A1E20]/70">
                    {selected.phone}
                  </p>
                  <p className="text-sm text-[#2A1E20]/70">
                    {selected.email}
                  </p>
                </section>

                <section>
                  <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]">
                    Pieces
                  </h3>
                  <ul className="mt-2 divide-y divide-[#D4B499]/50">
                    {selected.items.map((item, index) => (
                      <li
                        key={`${item.name}-${index}`}
                        className="flex items-center justify-between py-2.5 text-sm text-[#2A1E20]"
                      >
                        <span>
                          {item.name}
                          <span className="block text-xs text-[#2A1E20]/55">
                            {item.metal}
                            {item.size ? ` · ${item.size}` : ""}
                          </span>
                        </span>
                        <span className="text-[#5E2C36]">
                          × {item.quantity}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="flex items-center justify-between border-t border-[#D4B499]/60 pt-4">
                  <span className="text-sm uppercase tracking-[0.15em] text-[#2A1E20]">
                    Total
                  </span>
                  <span className="font-serif text-lg text-[#5E2C36]">
                    {money(selected.total)}
                  </span>
                </section>

                <section className="flex items-center justify-between">
                  <span className="text-sm text-[#2A1E20]/70">
                    Payment
                  </span>
                  <span className="text-sm font-medium text-[#5E2C36]">
                    {selected.payment === "COD"
                      ? "Cash on Delivery"
                      : "Online"}
                  </span>
                </section>

                <section>
                  <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]">
                    Update Status
                  </label>
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      changeStatus(selected.id, e.target.value as OrderStatus)
                    }
                    className="w-full border border-[#C89D54]/60 bg-[#EFE5D8] px-4 py-3 text-sm text-[#5E2C36] focus:border-[#C89D54] focus:outline-none"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </section>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}