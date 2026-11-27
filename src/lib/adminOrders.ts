export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export type OrderItem = {
  name: string;
  metal: string;
  size: string;
  quantity: number;
};

export type AdminOrder = {
  id: string;
  customer: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  items: OrderItem[];
  total: number;
  payment: "COD" | "Online";
  status: OrderStatus;
  date: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  joined: string;
};

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

function headers() {
  return {
    apikey: SUPABASE_KEY as string,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
  };
}

const FALLBACK_ORDERS: AdminOrder[] = [
  {
    id: "NR-2048",
    customer: "Ayesha Khan",
    email: "ayesha@example.com",
    phone: "+92 300 1234567",
    city: "Karachi",
    address: "House 12, Block 6, Clifton, Karachi",
    items: [
      { name: "Aurora Band", metal: "18k Soft Gold", size: "7", quantity: 1 },
      {
        name: "Solstice Pendant",
        metal: "Champagne Vermeil",
        size: "One Size",
        quantity: 1,
      },
    ],
    total: 41400,
    payment: "COD",
    status: "Pending",
    date: "2026-11-26",
  },
  {
    id: "NR-2047",
    customer: "Bilal Ahmed",
    email: "bilal@example.com",
    phone: "+92 321 9876543",
    city: "Lahore",
    address: "24-C, Gulberg III, Lahore",
    items: [
      {
        name: "Lumière Chain",
        metal: "18k Soft Gold",
        size: "One Size",
        quantity: 1,
      },
    ],
    total: 22900,
    payment: "Online",
    status: "Confirmed",
    date: "2026-11-25",
  },
  {
    id: "NR-2046",
    customer: "Fatima Noor",
    email: "fatima@example.com",
    phone: "+92 333 4455667",
    city: "Islamabad",
    address: "House 7, Street 4, F-7/2, Islamabad",
    items: [
      { name: "Élan Cuff", metal: "18k Soft Gold", size: "M", quantity: 1 },
      {
        name: "Rosé Drop Earrings",
        metal: "Rose Gold",
        size: "One Size",
        quantity: 2,
      },
    ],
    total: 78200,
    payment: "COD",
    status: "Shipped",
    date: "2026-11-24",
  },
  {
    id: "NR-2045",
    customer: "Zainab Raza",
    email: "zainab@example.com",
    phone: "+92 345 1122334",
    city: "Karachi",
    address: "Flat 3B, Sea View Apartments, Karachi",
    items: [
      { name: "Aurora Band", metal: "Rose Gold", size: "6", quantity: 1 },
    ],
    total: 14500,
    payment: "Online",
    status: "Delivered",
    date: "2026-11-22",
  },
  {
    id: "NR-2044",
    customer: "Hamza Iqbal",
    email: "hamza@example.com",
    phone: "+92 322 7788990",
    city: "Lahore",
    address: "5, Main Boulevard, DHA Phase 5, Lahore",
    items: [
      {
        name: "Heirloom Keepsake",
        metal: "Champagne Vermeil",
        size: "One Size",
        quantity: 1,
      },
    ],
    total: 36800,
    payment: "COD",
    status: "Cancelled",
    date: "2026-11-20",
  },
];

const FALLBACK_CUSTOMERS: Customer[] = [
  {
    id: "cus-1",
    name: "Ayesha Khan",
    email: "ayesha@example.com",
    phone: "+92 300 1234567",
    city: "Karachi",
    totalOrders: 3,
    joined: "2026-08-14",
  },
  {
    id: "cus-2",
    name: "Bilal Ahmed",
    email: "bilal@example.com",
    phone: "+92 321 9876543",
    city: "Lahore",
    totalOrders: 1,
    joined: "2026-09-02",
  },
  {
    id: "cus-3",
    name: "Fatima Noor",
    email: "fatima@example.com",
    phone: "+92 333 4455667",
    city: "Islamabad",
    totalOrders: 5,
    joined: "2026-06-21",
  },
  {
    id: "cus-4",
    name: "Zainab Raza",
    email: "zainab@example.com",
    phone: "+92 345 1122334",
    city: "Karachi",
    totalOrders: 2,
    joined: "2026-10-09",
  },
  {
    id: "cus-5",
    name: "Hamza Iqbal",
    email: "hamza@example.com",
    phone: "+92 322 7788990",
    city: "Lahore",
    totalOrders: 1,
    joined: "2026-11-01",
  },
];

let localOrders = [...FALLBACK_ORDERS];
let localCustomers = [...FALLBACK_CUSTOMERS];

export async function listOrders(): Promise<AdminOrder[]> {
  if (!isSupabaseConfigured) return localOrders;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?select=*&order=date.desc`,
      { headers: headers(), cache: "no-store" },
    );
    if (!res.ok) throw new Error(`List orders failed: ${res.status}`);
    return (await res.json()) as AdminOrder[];
  } catch (error) {
    console.warn("Supabase listOrders fallback:", error);
    return localOrders;
  }
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<void> {
  if (!isSupabaseConfigured) {
    localOrders = localOrders.map((o) =>
      o.id === id ? { ...o, status } : o,
    );
    return;
  }
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: headers(),
      body: JSON.stringify({ status }),
    },
  );
  if (!res.ok) throw new Error(`Update order failed: ${res.status}`);
}

export async function listCustomers(): Promise<Customer[]> {
  if (!isSupabaseConfigured) return localCustomers;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/profiles?select=*&order=joined.desc`,
      { headers: headers(), cache: "no-store" },
    );
    if (!res.ok) throw new Error(`List customers failed: ${res.status}`);
    return (await res.json()) as Customer[];
  } catch (error) {
    console.warn("Supabase listCustomers fallback:", error);
    return localCustomers;
  }
}