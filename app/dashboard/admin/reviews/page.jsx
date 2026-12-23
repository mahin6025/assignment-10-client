"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { adminApi, unwrapList } from "@/app/lib/api";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const res = await adminApi.reviews();
      setReviews(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleDelete = async (id) => {
    if (!id) return;
    setDeletingId(id);
    try {
      await adminApi.deleteReview(id);
      toast.success("Review deleted successfully");
      setReviews((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      toast.error(err.message || "Failed to delete review");
    } finally {
      setDeletingId(null);
    }
  };

  // Search filter
  const filteredReviews = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return reviews;

    return reviews.filter((r) => {
      const title = (r.listingTitle || "").toLowerCase();
      const buyer = (r.buyerName || "").toLowerCase();
      const comment = (r.comment || "").toLowerCase();
      return title.includes(q) || buyer.includes(q) || comment.includes(q);
    });
  }, [reviews, search]);

  // Average rating calculation
  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Manage Reviews
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Monitor platform reviews and remove abusive or fraudulent content.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Total Reviews
          </p>
          <p className="mt-2 text-2xl font-black text-[#0b132b]">
            {loading ? "—" : reviews.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Average Rating
          </p>
          <p className="mt-2 text-2xl font-black text-amber-500">
            {loading ? "—" : `${averageRating} / 5.0 ★`}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Showing Results
          </p>
          <p className="mt-2 text-2xl font-black text-[#157a47]">
            {loading ? "—" : filteredReviews.length}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by product title, buyer name, or comment..."
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : filteredReviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            {reviews.length === 0
              ? "No reviews have been submitted yet."
              : "No reviews match your search."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReviews.map((r) => {
            const rating = Number(r.rating || 0);
            const isDeleting = deletingId === r._id;

            return (
              <article
                key={r._id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  {/* Left: Review Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-extrabold text-[#0b132b]">
                        {r.listingTitle || "Product"}
                      </h2>
                      {r.orderId && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                          Order #{String(r.orderId).slice(-6)}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">
                        By {r.buyerName || "Buyer"}
                      </span>
                      {r.createdAt && (
                        <span>
                          • {new Date(r.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    {/* Star Rating */}
                    <div className="mt-2 flex items-center gap-1 text-base">
                      <span className="text-amber-400">
                        {"★".repeat(rating)}
                        <span className="text-slate-200">
                          {"★".repeat(Math.max(0, 5 - rating))}
                        </span>
                      </span>
                      <span className="ml-1 text-xs font-bold text-slate-500">
                        ({rating}/5)
                      </span>
                    </div>

                    {/* Comment */}
                    <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
                      {r.comment || "No comment provided."}
                    </p>
                  </div>

                  {/* Right: Delete Action */}
                  <div className="flex shrink-0 items-center sm:flex-col sm:items-end">
                    <button
                      type="button"
                      onClick={() => handleDelete(r._id)}
                      disabled={isDeleting}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      {isDeleting ? "Deleting..." : "Delete Review"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}