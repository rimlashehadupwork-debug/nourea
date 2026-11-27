"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Plus, X } from "lucide-react";
import {
  BADGE_OPTIONS,
  CATEGORY_OPTIONS,
  METAL_OPTIONS,
  SIZE_OPTIONS,
  createProduct,
  listProducts,
  updateProduct,
  type AdminProduct,
} from "@/lib/adminProducts";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

type FormState = {
  title: string;
  slug: string;
  category: string;
  price: string;
  compareAtPrice: string;
  metals: string[];
  sizes: string[];
  badge: string;
  description: string;
  craftsmanship: string;
  images: string[];
  inStock: boolean;
};

const EMPTY: FormState = {
  title: "",
  slug: "",
  category: "Rings",
  price: "",
  compareAtPrice: "",
  metals: ["18k Soft Gold"],
  sizes: ["5"],
  badge: "None",
  description: "",
  craftsmanship: "",
  images: [],
  inStock: true,
};

export default function ProductForm() {
  const router = useRouter();
  const params = useSearchParams();
  const editId = params.get("id");

  const [form, setForm] = useState<FormState>(EMPTY);
  const [imageUrl, setImageUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editId) return;
    let active = true;
    listProducts().then((products) => {
      const found = products.find((p) => p.id === editId);
      if (!active || !found) return;
      setForm({
        title: found.title,
        slug: found.slug,
        category: found.category,
        price: String(found.price),
        compareAtPrice: found.compareAtPrice
          ? String(found.compareAtPrice)
          : "",
        metals: found.metals,
        sizes: found.sizes,
        badge: found.badge,
        description: found.description,
        craftsmanship: found.craftsmanship.join("\n"),
        images: found.images,
        inStock: found.inStock,
      });
    });
    return () => {
      active = false;
    };
  }, [editId]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const onTitleChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: prev.slug || slugify(value),
    }));
  };

  const toggleMeta = (key: "metals" | "sizes", value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }));
  };

  const addImageUrl = () => {
    const value = imageUrl.trim();
    if (!value) return;
    update("images", [...form.images, value]);
    setImageUrl("");
  };

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, reader.result as string],
          }));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const payload: Omit<AdminProduct, "id"> = {
      title: form.title.trim(),
      slug: form.slug || slugify(form.title),
      category: form.category,
      metals: form.metals,
      sizes: form.sizes,
      price: Number(form.price) || 0,
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : null,
      badge: form.badge,
      description: form.description.trim(),
      craftsmanship: form.craftsmanship
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      images: form.images,
      inStock: form.inStock,
    };

    try {
      if (editId) {
        await updateProduct(editId, payload);
      } else {
        await createProduct(payload);
      }
      router.push("/admin/products");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6">
            <h2 className="font-serif text-lg text-[#5E2C36]">Details</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                  Jewelry Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => onTitleChange(e.target.value)}
                  placeholder="Aurora Band"
                  className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                  URL Slug
                </label>
                <input
                  value={form.slug}
                  onChange={(e) => update("slug", slugify(e.target.value))}
                  placeholder="aurora-band"
                  className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => update("category", e.target.value)}
                  className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] focus:border-[#C89D54] focus:outline-none"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                  Badge
                </label>
                <select
                  value={form.badge}
                  onChange={(e) => update("badge", e.target.value)}
                  className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] focus:border-[#C89D54] focus:outline-none"
                >
                  {BADGE_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                  Price (PKR)
                </label>
                <input
                  required
                  type="number"
                  min={0}
                  value={form.price}
                  onChange={(e) => update("price", e.target.value)}
                  placeholder="14500"
                  className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                  Compare-at Price
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.compareAtPrice}
                  onChange={(e) => update("compareAtPrice", e.target.value)}
                  placeholder="18500"
                  className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6">
            <h2 className="font-serif text-lg text-[#5E2C36]">
              Metals & Sizes
            </h2>
            <div className="mt-4">
              <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                Available Metals
              </p>
              <div className="flex flex-wrap gap-4">
                {METAL_OPTIONS.map((metal) => (
                  <label
                    key={metal}
                    className="flex items-center gap-2 text-sm text-[#2A1E20]"
                  >
                    <input
                      type="checkbox"
                      checked={form.metals.includes(metal)}
                      onChange={() => toggleMeta("metals", metal)}
                      className="h-4 w-4 accent-[#5E2C36]"
                    />
                    {metal}
                  </label>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <p className="mb-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
                Available Sizes
              </p>
              <div className="flex flex-wrap gap-2">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleMeta("sizes", size)}
                    className={`border px-3 py-1.5 text-xs transition-colors ${
                      form.sizes.includes(size)
                        ? "border-[#5E2C36] bg-[#5E2C36] text-[#F7F2EC]"
                        : "border-[#D4B499]/70 text-[#5E2C36] hover:border-[#A6757B]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6">
            <h2 className="font-serif text-lg text-[#5E2C36]">Description</h2>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={4}
              placeholder="A feather-light band in 18k soft gold…"
              className="mt-4 w-full resize-none border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
            <label className="mb-1.5 mt-4 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-[#A6757B]">
              Craftsmanship Details (one per line)
            </label>
            <textarea
              value={form.craftsmanship}
              onChange={(e) => update("craftsmanship", e.target.value)}
              rows={3}
              placeholder={"Hand-finished in our atelier\nHallmarked 18k gold"}
              className="w-full resize-none border border-[#C89D54]/50 bg-[#F7F2EC] px-4 py-2.5 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6">
            <h2 className="font-serif text-lg text-[#5E2C36]">Images</h2>
            <div className="mt-4 flex gap-2">
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="/images/cat-rings.jpg"
                className="w-full border border-[#C89D54]/50 bg-[#F7F2EC] px-3 py-2 text-sm text-[#2A1E20] placeholder:text-[#2A1E20]/40 focus:border-[#C89D54] focus:outline-none"
              />
              <button
                type="button"
                onClick={addImageUrl}
                aria-label="Add image URL"
                className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#5E2C36] text-[#F7F2EC] hover:bg-[#6d3441]"
              >
                <Plus className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <label className="mt-3 block cursor-pointer border border-dashed border-[#C89D54]/70 bg-[#F7F2EC] px-4 py-6 text-center text-xs text-[#2A1E20]/60 hover:border-[#A6757B]">
              Upload from device
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => addFiles(e.target.files)}
              />
            </label>

            {form.images.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {form.images.map((src, index) => (
                  <div
                    key={`${src.slice(0, 24)}-${index}`}
                    className="group relative aspect-square overflow-hidden rounded-md bg-[#F7F2EC]"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                    <button
                      type="button"
                      aria-label="Remove image"
                      onClick={() =>
                        update(
                          "images",
                          form.images.filter((_, i) => i !== index),
                        )
                      }
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#5E2C36] text-[#F7F2EC]"
                    >
                      <X className="h-3 w-3" strokeWidth={2} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border border-[#C89D54]/50 bg-[#EFE5D8] p-6">
            <label className="flex items-center gap-2 text-sm text-[#2A1E20]">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => update("inStock", e.target.checked)}
                className="h-4 w-4 accent-[#5E2C36]"
              />
              In stock
            </label>
          </div>

          {error && (
            <p className="border border-[#A6757B] bg-[#A6757B]/10 px-4 py-3 text-sm text-[#5E2C36]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-[#5E2C36] py-4 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-[#F7F2EC] transition-colors hover:bg-[#6d3441] disabled:opacity-60"
          >
            {saving ? "Saving…" : editId ? "Save Changes" : "Save Product"}
          </button>
        </div>
      </div>
    </form>
  );
}