"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { productApi, categoryApi, unwrapList } from "@/app/lib/api";

const CONDITIONS = ["New", "Like New", "Used", "Refurbished"];

const FALLBACK_CATEGORIES = [
  { name: "Electronics" },
  { name: "Fashion" },
  { name: "Home & Living" },
  { name: "Accessories" },
];

export default function CreateListingPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    condition: "Used",
    price: "",
    quantity: "1", // 👈 নতুন
    location: "",
    image: "",
  });

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const res = await categoryApi.getAll();
        const list = unwrapList(res);

        if (!active) return;

        if (list.length > 0) {
          setCategories(list);
          setForm((prev) => ({
            ...prev,
            category: prev.category || list[0].name,
          }));
        } else {
          setCategories(FALLBACK_CATEGORIES);
          setForm((prev) => ({
            ...prev,
            category: prev.category || FALLBACK_CATEGORIES[0].name,
          }));
        }
      } catch {
        if (!active) return;
        setCategories(FALLBACK_CATEGORIES);
        setForm((prev) => ({
          ...prev,
          category: prev.category || FALLBACK_CATEGORIES[0].name,
        }));
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Title and description are required");
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      toast.error("Please enter a valid price");
      return;
    }
    if (!form.quantity || Number(form.quantity) < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }
    if (!form.category) {
      toast.error("Please select a category");
      return;
    }

    setLoading(true);
    try {
      await productApi.create({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        condition: form.condition,
        price: Number(form.price),
        quantity: Number(form.quantity), // 👈 স্টকে পাঠানো হলো
        location: form.location.trim(),
        image: form.image.trim(),
      });

      toast.success(
        "Listing created! Waiting for admin approval before going live."
      );
      router.push("/dashboard/seller/listings");
    } catch (err) {
      toast.error(err.message || "Could not create listing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-5">
        <Link
          href="/dashboard/seller/listings"
          className="text-sm font-bold text-[#157a47] hover:underline"
        >
          ← Back to My Listings
        </Link>

        <h1 className="mt-2 text-2xl font-black text-[#0b132b] sm:text-3xl">
          Create <span className="text-[#157a47]">Listing</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          New listings go live after admin approval.
        </p>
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
            placeholder="e.g. MacBook Air M1 - Like New"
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
            placeholder="Describe the item, its condition, and key details..."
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
              required
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.name || c} value={c.name || c}>
                  {c.name || c}
                </option>
              ))}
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
              placeholder="0.00"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            />
          </div>

          {/* 👇 নতুন Quantity ইনপুট */}
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Quantity (Stock)
            </label>
            <input
              type="number"
              name="quantity"
              min="1"
              step="1"
              value={form.quantity}
              onChange={handleChange}
              placeholder="1"
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Seller Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Dhaka, Bangladesh"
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
            placeholder="https://example.com/item.jpg"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
          />
          {form.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={form.image}
              alt="Preview"
              className="mt-3 h-28 w-28 rounded-xl border border-slate-200 object-cover"
            />
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 rounded-xl bg-[#157a47] px-6 py-3.5 text-base font-bold text-white hover:bg-[#11633a] disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit for Approval"}
          </button>

          <Link
            href="/dashboard/seller/listings"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-bold text-slate-800 hover:border-[#157a47]"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}