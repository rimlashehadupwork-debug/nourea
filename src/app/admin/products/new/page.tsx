"use client";

import { Suspense } from "react";
import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-[#5E2C36]">
          Add New Product
        </h1>
        <p className="mt-1 text-xs text-[#2A1E20]/55">
          Create a new piece for the Nouraé collection.
        </p>
      </div>
      <Suspense
        fallback={
          <p className="text-sm text-[#2A1E20]/55">Loading form…</p>
        }
      >
        <ProductForm />
      </Suspense>
    </div>
  );
}