"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { productApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

const FILTERS = ["all", "pending", "approved", "rejected", "sold", "deleted"];

// পুরোনো "active" ডাটাকে "approved" হিসেবে দেখাবে
function normalizeStatus(status) {
  const s = (status || "pending").toLowerCase();
  if (s === "active") return "approved";
  return s;
}

export default function AdminListingsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const loadListings = async () => {
    setLoading(true);
    try {
      const res = await productApi.adminAll();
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

  const handleAction = async (id, fn, successMsg, newStatus) => {
    try {
      await fn(id);
      toast.success(successMsg);

      // UI-তে সাথে সাথে স্ট্যাটাস আপডেট (বাটন সরে গিয়ে টেক্সট আসবে)
      setListings((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: newStatus } : item
        )
      );

      loadListings();
    } catch (err) {
      toast.error(err.message || "Action failed");
    }
  };

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      const status = normalizeStatus(item.status);
      const statusOk = filter === "all" || status === filter;

      const q = search.trim().toLowerCase();
      const textOk =
        !q ||
        (item.title || item.name || "").toLowerCase().includes(q) ||
        (item.category || "").toLowerCase().includes(q) ||
        (item.sellerEmail || "").toLowerCase().includes(q);

      return statusOk && textOk;
    });
  }, [listings, filter, search]);

  return (
    <div>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
            Manage Listings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Approve, reject, feature, or remove platform listings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase transition ${
                filter === f
                  ? "bg-[#157a47] text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-[#157a47]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, category, or seller email..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
        />
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No listings found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => {
            const status = normalizeStatus(p.status);
            const stock =
              typeof p.quantity === "number"
                ? p.quantity
                : status === "sold"
                ? 0
                : 1;

            // এই তিনটি স্ট্যাটাসে ডান পাশের সব বাটন লুকিয়ে শুধু টেক্সট দেখাবে
            const isFinalStatus =
              status === "approved" ||
              status === "rejected" ||
              status === "deleted";

            const canApprove = status === "pending";
            const canReject = status === "pending";
            const canDelete = status === "pending" || status === "sold";
            const canFeature = status === "sold";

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
                    {p.featured && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {p.category || "General"} • {p.condition || "Used"} • $
                    {Number(p.price || 0).toFixed(2)} • Stock: {stock} • Views:{" "}
                    {p.views || 0}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Seller: {p.sellerName || "—"} ({p.sellerEmail || "—"})
                  </p>
                </div>

                {/* ডান পাশের একশন এরিয়া */}
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  {isFinalStatus ? (
                    // ✅ Approved / Rejected / Deleted হলে শুধু স্ট্যাটাস টেক্সট দেখাবে
                    <span
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase ${
                        status === "approved"
                          ? "bg-emerald-50 text-emerald-700"
                          : status === "rejected"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {status}
                    </span>
                  ) : (
                    // ⏳ Pending (বা Sold) হলে বাটনগুলো দেখাবে
                    <>
                      {canApprove && (
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(
                              p._id,
                              productApi.approve,
                              "Listing approved",
                              "approved"
                            )
                          }
                          className="rounded-lg bg-[#157a47] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#11633a]"
                        >
                          Approve
                        </button>
                      )}

                      {canReject && (
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(
                              p._id,
                              productApi.reject,
                              "Listing rejected",
                              "rejected"
                            )
                          }
                          className="rounded-lg border border-amber-300 px-3 py-1.5 text-xs font-bold text-amber-700 hover:bg-amber-50"
                        >
                          Reject
                        </button>
                      )}

                      {canFeature && (
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(
                              p._id,
                              productApi.toggleFeature,
                              p.featured
                                ? "Removed from featured"
                                : "Marked as featured",
                              status
                            )
                          }
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
                        >
                          {p.featured ? "Unfeature" : "Feature"}
                        </button>
                      )}

                      <Link
                        href={`/products/${p._id}`}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
                      >
                        View
                      </Link>

                      {canDelete && (
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(
                              p._id,
                              productApi.remove,
                              "Listing deleted",
                              "deleted"
                            )
                          }
                          className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}