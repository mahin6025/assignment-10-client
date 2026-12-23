"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { productApi, categoryApi, unwrapData, unwrapList } from "@/app/lib/api";


const CONDITIONS = ["New", "Like New", "Used", "Refurbished"];

export default function EditListingPage() {
  const router = useRouter();
  const { id } = useParams();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    condition: "Used",
    price: "",
    location: "",
    image: "",
  });

  useEffect(() => {
    (async () => {
      try {
        const [productRes, catRes] = await Promise.allSettled([
          productApi.getById(id),
          categoryApi.getAll(),
        ]);

        if (catRes.status === "fulfilled") {
          setCategories(unwrapList(catRes.value));
        }

        if (productRes.status === "fulfilled") {
          const p = unwrapData(productRes.value);
          setForm({
            title: p.title || p.name || "",
            description: p.description || "",
            category: p.category || "",
            condition: p.condition || "Used",
            price: p.price ?? "",
            location: p.location || "",
            image: p.image || p.imageUrl || "",
          });
        } else {
          toast.error("Failed to load listing");
          router.replace("/dashboard/seller/listings");
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [id, router]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Title and description are required");
      return;
    }

    setSaving(true);
    try {
      await productApi.update(id, {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        condition: form.condition,
        price: Number(form.price),
        location: form.location.trim(),
        image: form.image.trim(),
      });

      toast.success("Listing updated successfully");
      router.push("/dashboard/seller/listings");
    } catch (err) {
      toast.error(err.message || "Could not update listing");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-96 animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5">
        <Link
          href="/dashboard/seller"
          className="text-sm font-bold text-[#157a47] hover:underline"
        >
          ← Back to My Listings
        </Link>
        
        <h1 className="mt-2 text-2xl font-black text-[#0b132b] sm:text-3xl">
          Edit <span className="text-[#157a47]">Listing</span>
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-800">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-800">
            Description
          </label>
          <textarea
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            >
              {categories.length > 0 ? (
                categories.map((c) => (
                  <option key={c.name || c} value={c.name || c}>
                    {c.name || c}
                  </option>
                ))
              ) : (
                <option value={form.category}>{form.category}</option>
              )}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Condition
            </label>
            <select
              name="condition"
              value={form.condition}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            >
              {CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Price ($)
            </label>
            <input
              type="number"
              name="price"
              min="1"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-800">
            Image URL
          </label>
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-[#157a47] px-6 py-3.5 text-base font-bold text-white hover:bg-[#11633a] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}