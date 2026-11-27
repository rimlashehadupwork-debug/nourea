"use client";

import { useEffect, useMemo, useState } from "react";
import {
  isSupabaseConfigured,
  listCustomers,
  type Customer,
} from "@/lib/adminOrders";

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    listCustomers().then((data) => {
      if (active) {
        setCustomers(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) =>
      [c.name, c.email, c.phone, c.city].join(" ").toLowerCase().includes(q),
    );
  }, [customers, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-[#5E2C36]">Customers</h1>
        <p className="mt-1 text-xs text-[#2A1E20]/55">
          {isSupabaseConfigured
            ? "Connected to Supabase"
            : "Preview mode — using local fallback data"}
        </p>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name, email, phone or city…"
        className="w-full border border-[#D4B499]/70 bg-[#EFE5D8] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none sm:max-w-sm"
      />

      <div className="border border-[#C89D54]/50 bg-[#EFE5D8]">
        {loading ? (
          <p className="px-6 py-16 text-center text-sm text-[#2A1E20]/55">
            Loading customers…
          </p>
        ) : filtered.length === 0 ? (
          <p className="px-6 py-16 text-center font-serif text-xl text-[#5E2C36]">
            No customers found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-[#D4B499]/60 text-[0.55rem] uppercase tracking-[0.18em] text-[#2A1E20]/50">
                  <th className="px-6 py-3 font-medium">Full Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Phone</th>
                  <th className="px-4 py-3 font-medium">City</th>
                  <th className="px-4 py-3 font-medium">Orders</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4B499]/50">
                {filtered.map((customer) => (
                  <tr key={customer.id} className="text-sm text-[#2A1E20]">
                    <td className="px-6 py-4 font-medium text-[#5E2C36]">
                      {customer.name}
                    </td>
                    <td className="px-4 py-4">{customer.email}</td>
                    <td className="px-4 py-4">{customer.phone}</td>
                    <td className="px-4 py-4">{customer.city}</td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-[#C89D54] px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-[#2A1E20]">
                        {customer.totalOrders}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-[#2A1E20]/70">
                      {customer.joined}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}