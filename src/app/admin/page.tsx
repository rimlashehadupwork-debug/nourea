"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

type Status = "Pending" | "Confirmed" | "Shipped" | "Delivered";

type Order = {
  id: string;
  customer: string;
  city: string;
  items: number;
  total: string;
  payment: "COD" | "Online";
  status: Status;
};

const STATUSES: Status[] = ["Pending", "Confirmed", "Shipped", "Delivered"];

const STATUS_STYLES: Record<Status, string> = {
  Pending: "bg-[#A6757B] text-[#F7F2EC]",
  Confirmed: "bg-[#C89D54] text-[#2A1E20]",
  Shipped: "bg-[#EFE5D8] text-[#5E2C36]",
  Delivered: "bg-[#5E2C36] text-[#F7F2EC]",
};

const INITIAL_ORDERS: Order[] = [
  {
    id: "NR-2048",
    customer: "Ayesha Khan",
    city: "Karachi",
    items: 2,
    total: "Rs. 41,400",
    payment: "COD",
    status: "Pending",
  },
  {
    id: "NR-2047",
    customer: "Bilal Ahmed",
    city: "Lahore",
    items: 1,
    total: "Rs. 22,900",
    payment: "Online",
    status: "Confirmed",
  },
  {
    id: "NR-2046",
    customer: "Fatima Noor",
    city: "Islamabad",
    items: 3,
    total: "Rs. 78,200",
    payment: "COD",
    status: "Shipped",
  },
  {
    id: "NR-2045",
    customer: "Zainab Raza",
    city: "Karachi",
    items: 1,
    total: "Rs. 14,500",
    payment: "Online",
    status: "Delivered",
  },
  {
    id: "NR-2044",
    customer: "Hamza Iqbal",
    city: "Lahore",
    items: 2,
    total: "Rs. 36,800",
    payment: "COD",
    status: "Pending",
  },
];

const LOW_STOCK = [
  { name: "Aurora Band", sku: "NR-R-01", stock: 3 },
  { name: "Élan Cuff", sku: "NR-B-04", stock: 2 },
  { name: "Solstice Pendant", sku: "NR-N-02", stock: 4 },
];

export default function AdminOverviewPage() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;

  const updateStatus = (id: string, status: Status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o)),
    );
  };

  const kpis = [
    { label: "Total Revenue", value: "Rs. 248,500" },
    {
      label: "Total Orders",
      value: String(orders.length + 42),
      badge: `${pendingCount} pending`,
    },
    { label: "Active Jewelry Pieces", value: "148" },
    { label: "Registered Customers", value: "1,024" },
  ];

  return (
    <div className="space-y-8">
      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6"
          >
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[#A6757B]">
              {kpi.label}
            </p>
            <div className="mt-3 flex items-end justify-between gap-2">
              <span className="font-serif text-3xl text-[#5E2C36]">
                {kpi.value}
              </span>
              {kpi.badge && (
                <span className="rounded-full bg-[#A6757B] px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-[#F7F2EC]">
                  {kpi.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">
        {/* Recent orders */}
        <div className="xl:col-span-2">
          <div className="border border-[#C89D54]/50 bg-[#EFE5D8]">
            <div className="flex items-center justify-between border-b border-[#D4B499]/60 px-6 py-4">
              <h2 className="font-serif text-xl text-[#5E2C36]">
                Recent Orders
              </h2>
              <span className="text-[0.6rem] uppercase tracking-[0.18em] text-[#2A1E20]/55">
                {orders.length} shown
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="text-[0.55rem] uppercase tracking-[0.18em] text-[#2A1E20]/50">
                    <th className="px-6 py-3 font-medium">Order</th>
                    <th className="px-4 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Items</th>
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
                      <td className="px-4 py-4">
                        <span className="block">{order.customer}</span>
                        <span className="text-xs text-[#2A1E20]/55">
                          {order.city}
                        </span>
                      </td>
                      <td className="px-4 py-4">{order.items}</td>
                      <td className="px-4 py-4">{order.total}</td>
                      <td className="px-4 py-4">
                        <span className="text-xs uppercase tracking-[0.12em] text-[#2A1E20]/70">
                          {order.payment}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] ${STATUS_STYLES[order.status]}`}
                          >
                            {order.status}
                          </span>
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(
                                order.id,
                                e.target.value as Status,
                              )
                            }
                            className="border border-[#D4B499]/70 bg-[#F7F2EC] px-2 py-1 text-xs text-[#5E2C36] focus:border-[#C89D54] focus:outline-none"
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Low stock / bestsellers */}
        <div className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6">
          <h2 className="font-serif text-xl text-[#5E2C36]">
            Low Stock / Bestsellers
          </h2>
          <p className="mt-1 text-xs text-[#2A1E20]/55">
            Replenish these pieces soon.
          </p>

          <ul className="mt-5 space-y-4">
            {LOW_STOCK.map((item) => (
              <li
                key={item.sku}
                className="flex items-center justify-between border-b border-[#D4B499]/50 pb-3 last:border-none"
              >
                <div>
                  <p className="text-sm font-medium text-[#2A1E20]">
                    {item.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#2A1E20]/50">
                    {item.sku}
                  </p>
                </div>
                <span className="rounded-full bg-[#A6757B] px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-[#F7F2EC]">
                  {item.stock} left
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="/admin/products/new"
            className="mt-6 flex w-full items-center justify-center gap-2 bg-[#5E2C36] py-3.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441]"
          >
            <Plus className="h-4 w-4" strokeWidth={1.75} />
            Add Product
          </Link>
        </div>
      </div>
    </div>
  );
}