"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { orderApi, reviewApi, unwrapData } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

const TIMELINE_STEPS = ["placed", "shipped", "delivered"];

export default function OrderDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [delivering, setDelivering] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await orderApi.getById(id);
        if (active) setOrder(unwrapData(res));
      } catch (err) {
        toast.error(err.message || "Failed to load order");
        router.replace("/dashboard/user/orders");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [id, router]);

  const handleDeliver = async () => {
    setDelivering(true);
    try {
      await orderApi.markDelivered(id);
      setOrder((prev) => ({
        ...prev,
        orderStatus: "delivered",
        timeline: [
          ...(prev.timeline || []),
          { status: "delivered", at: new Date().toISOString() },
        ],
      }));
      toast.success("Order marked as delivered");
    } catch (err) {
      toast.error(err.message || "Could not mark as delivered");
    } finally {
      setDelivering(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Please write a short comment");
      return;
    }
    setSubmittingReview(true);
    try {
      await reviewApi.create({
        orderId: order._id,
        rating,
        comment: comment.trim(),
      });
      toast.success("Review submitted!");
      setOrder((prev) => ({ ...prev, isReviewed: true }));
      setReviewOpen(false);
      setComment("");
      setRating(5);
    } catch (err) {
      toast.error(err.message || "Failed to submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDownloadReceipt = () => {
    if (!order) return;
    const lines = [
      `ShopSphere Payment Receipt`,
      `--------------------------------`,
      `Order: #${order.orderNumber || order._id}`,
      `Date: ${new Date(order.createdAt).toLocaleString()}`,
      `Buyer: ${order.buyerName || ""} (${order.buyerEmail || ""})`,
      `Seller: ${order.sellerName || ""}`,
      `Item: ${order.listingSnapshot?.title || ""}`,
      `Amount: $${Number(order.amount || 0).toFixed(2)}`,
      `Payment Status: ${order.paymentStatus || ""}`,
      `Order Status: ${order.orderStatus || ""}`,
      `--------------------------------`,
      `Thank you for using ShopSphere!`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `receipt-${order.orderNumber || order._id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading || !order) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-32 animate-pulse rounded-2xl bg-white" />
        <div className="h-56 animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  const snap = order.listingSnapshot || {};
  const timeline = Array.isArray(order.timeline) ? order.timeline : [];
  const timelineMap = {};
  timeline.forEach((t) => { timelineMap[t.status] = t.at; });

  const canDeliver = order.orderStatus === "shipped";
  const canReview = order.orderStatus === "delivered" && !order.isReviewed;

  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <Link href="/dashboard/user/orders" className="text-sm font-bold text-[#157a47] hover:underline">
          ← Back to Orders
        </Link>
      </div>

      <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
        Order #{order.orderNumber || order._id?.slice(-6)}
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Placed on {new Date(order.createdAt).toLocaleDateString()}
      </p>

      {/* Listing summary */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={snap.image || "/banner.png"}
              alt={snap.title || ""}
              className="h-32 w-full rounded-xl border border-slate-200 object-cover sm:h-28 sm:w-28"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {snap.category || "General"}
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-[#0b132b]">
                {snap.title || "Untitled Item"}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                {snap.description || "No description available."}
              </p>
              {snap.condition && (
                <span className="mt-2 inline-flex rounded-full bg-[#eaf5eb] px-2.5 py-0.5 text-[11px] font-bold text-[#157a47]">
                  {snap.condition}
                </span>
              )}
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-slate-500">Total</p>
              <p className="text-2xl font-black text-[#0b132b]">
                ${Number(order.amount || 0).toFixed(2)}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5 sm:justify-end">
                <StatusBadge status={order.paymentStatus} />
                <StatusBadge status={order.orderStatus} />
              </div>
            </div>
          </div>

          {/* Seller Info */}
          <div className="mt-5 rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Seller</p>
            <p className="mt-1 text-sm font-bold text-[#0b132b]">
              {order.sellerName || "Unknown Seller"}
            </p>
            {order.sellerEmail && (
              <p className="text-xs text-slate-600">{order.sellerEmail}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-base font-extrabold text-[#0b132b]">Actions</h3>
          <div className="mt-4 flex flex-col gap-2.5">
            {canDeliver && (
              <button
                type="button"
                onClick={handleDeliver}
                disabled={delivering}
                className="w-full rounded-xl bg-[#157a47] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#11633a] disabled:opacity-60"
              >
                {delivering ? "Updating..." : "Mark as Delivered"}
              </button>
            )}

            {canReview && (
              <button
                type="button"
                onClick={() => setReviewOpen(true)}
                className="w-full rounded-xl border border-[#157a47] px-4 py-2.5 text-sm font-bold text-[#157a47] hover:bg-[#f3faf4]"
              >
                Leave a Review
              </button>
            )}

            {order.orderStatus === "delivered" && order.isReviewed && (
              <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                ✓ Review submitted for this order
              </p>
            )}

            {order.paymentStatus === "paid" && (
              <button
                type="button"
                onClick={handleDownloadReceipt}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:border-[#157a47] hover:text-[#157a47]"
              >
                Download Receipt
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h3 className="text-base font-extrabold text-[#0b132b]">Order Timeline</h3>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-0">
          {TIMELINE_STEPS.map((step, idx) => {
            const done = Boolean(timelineMap[step]);
            const at = timelineMap[step];
            return (
              <div key={step} className="flex flex-1 items-start gap-3 sm:flex-col sm:items-center sm:gap-2">
                <div className="flex items-center sm:w-full">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                      done
                        ? "border-[#157a47] bg-[#157a47] text-white"
                        : "border-slate-300 bg-white text-slate-400"
                    }`}
                  >
                    {done ? "✓" : idx + 1}
                  </div>
                  {idx < TIMELINE_STEPS.length - 1 && (
                    <div
                      className={`hidden h-0.5 flex-1 sm:block ${
                        done ? "bg-[#157a47]" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
                <div className="sm:text-center">
                  <p className={`text-sm font-bold capitalize ${done ? "text-[#0b132b]" : "text-slate-400"}`}>
                    {step}
                  </p>
                  {at && (
                    <p className="text-xs text-slate-500">
                      {new Date(at).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review Modal */}
      {reviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0b132b]">Leave a Review</h3>
              <button
                type="button"
                onClick={() => setReviewOpen(false)}
                className="text-slate-500 hover:text-slate-900"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="mt-4 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-800">Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      className={`text-2xl leading-none transition ${
                        n <= rating ? "text-amber-400" : "text-slate-300"
                      }`}
                      aria-label={`Rate ${n} stars`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-800">Comment</label>
                <textarea
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your experience with this item..."
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setReviewOpen(false)}
                  className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="flex-1 rounded-xl bg-[#157a47] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#11633a] disabled:opacity-60"
                >
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}