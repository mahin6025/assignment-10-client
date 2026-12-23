"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { productApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function MyListingsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadListings = async () => {
    setLoading(true);
    try {
      const res = await productApi.myListings();
      setListings(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load listings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadListings();
  }, []);

  const handleDelete = async (id) => {
    try {
      await productApi.remove(id);
      toast.success("Listing deleted");
      setListings((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(err.message || "Could not delete listing");
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
            My Listings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your product listings.
          </p>
        </div>

        <Link
          href="/dashboard/seller/listings/create"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
        >
          + Create Listing
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            You haven&apos;t created any listings yet.
          </p>
          <Link
            href="/dashboard/seller/listings/create"
            className="mt-4 inline-flex rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
          >
            Create Your First Listing
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((p) => {
            const status = (p.status || "pending").toLowerCase();
            return (
              <div
                key={p._id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image || p.imageUrl || "/banner.png"}
                  alt={p.title || "Listing"}
                  className="h-24 w-full rounded-xl border border-slate-200 object-cover sm:h-20 sm:w-24"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-base font-extrabold text-[#0b132b]">
                      {p.title || p.name || "Untitled"}
                    </p>
                    <StatusBadge status={status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {p.category || "General"} • {p.condition || "Used"} • $
                    {Number(p.price || 0).toFixed(2)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Views: {p.views || 0} •{" "}
                    {p.createdAt
                      ? new Date(p.createdAt).toLocaleDateString()
                      : "—"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <Link
                    href={`/products/${p._id}`}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
                  >
                    View
                  </Link>
                  <Link
                    href={`/dashboard/seller/listings/${p._id}/edit`}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(p._id)}
                    className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}