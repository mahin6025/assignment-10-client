"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { reviewApi, unwrapList } from "@/app/lib/api";

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await reviewApi.myReviews();
        if (active) setReviews(unwrapList(res));
      } catch (err) {
        toast.error(err.message || "Failed to load reviews");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">My Reviews</h1>
        <p className="mt-1 text-sm text-slate-600">
          Reviews you&apos;ve submitted for delivered orders.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            You haven&apos;t submitted any reviews yet. Mark an order as delivered to leave a review.
          </p>
          <Link
            href="/dashboard/user/orders"
            className="mt-4 inline-flex rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
          >
            Go to My Orders
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div
              key={r._id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-base font-extrabold text-[#0b132b]">
                    {r.listingTitle || "Product"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Order #{r.orderNumber || r.orderId?.slice(-6)} •{" "}
                    {r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ""}
                  </p>
                </div>
                <span className="shrink-0 text-lg font-bold text-amber-400">
                  {"★".repeat(r.rating || 0)}
                  <span className="text-slate-200">
                    {"★".repeat(5 - (r.rating || 0))}
                  </span>
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {r.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}