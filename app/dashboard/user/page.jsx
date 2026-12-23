"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { orderApi, reviewApi, wishlistApi, unwrapList, unwrapData } from "@/app/lib/api";
import { useSession } from "@/app/lib/auth-client";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function BuyerOverviewPage() {
  const { data: session } = useSession();
  const user = session?.user;

  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const [oRes, rRes, wRes] = await Promise.allSettled([
          orderApi.myOrders(),
          reviewApi.myReviews(),
          wishlistApi.my(),
        ]);

        if (!active) return;

        if (oRes.status === "fulfilled") {
          setOrders(unwrapList(oRes.value));
        }
        if (rRes.status === "fulfilled") {
          setReviews(unwrapList(rRes.value));
        }
        if (wRes.status === "fulfilled") {
          const w = unwrapData(wRes.value);
          setWishlistCount(Array.isArray(w?.listingIds) ? w.listingIds.length : 0);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const totalOrders = orders.length;
  const totalSpent = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);

  const recentOrders = orders.slice(0, 4);
  const recentReviews = reviews.slice(0, 3);

  const stats = [
    { label: "Total Orders", value: totalOrders, href: "/dashboard/user/orders" },
    { label: "Total Spent", value: `$${totalSpent.toFixed(2)}`, href: "/dashboard/user/orders" },
    { label: "Wishlist Items", value: wishlistCount, href: "/products" },
    { label: "Reviews Given", value: reviews.length, href: "/dashboard/user/reviews" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Welcome back, <span className="text-[#157a47]">{user?.name || "Buyer"}</span>!
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Here&apos;s a quick overview of your buying activity on ShopSphere.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#157a47]/40 hover:shadow-md"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {s.label}
            </p>
            <p className="mt-2 text-2xl font-black text-[#0b132b] sm:text-3xl">
              {loading ? "—" : s.value}
            </p>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#0b132b]">Recent Orders</h2>
          <Link href="/dashboard/user/orders" className="text-sm font-bold text-[#157a47] hover:underline">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-16 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
            <p className="text-sm text-slate-600">You haven&apos;t placed any orders yet.</p>
            <Link
              href="/products"
              className="mt-4 inline-flex rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <Link
                key={order._id}
                href={`/dashboard/user/orders/${order._id}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-[#157a47]/40 hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#0b132b]">
                    {order.listingSnapshot?.title || "Order"} 
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    #{order.orderNumber || order._id?.slice(-6)} • ${order.amount}
                  </p>
                </div>
                <StatusBadge status={order.orderStatus} />
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Recent Reviews */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#0b132b]">Recent Reviews</h2>
          <Link href="/dashboard/user/reviews" className="text-sm font-bold text-[#157a47] hover:underline">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((n) => (
              <div key={n} className="h-14 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : recentReviews.length === 0 ? (
          <p className="text-sm text-slate-600">
            No reviews yet. You can review a delivered order from the order details page.
          </p>
        ) : (
          <div className="space-y-3">
            {recentReviews.map((r) => (
              <div key={r._id} className="rounded-xl border border-slate-200 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-bold text-[#0b132b]">
                    {r.listingTitle || "Product"}
                  </p>
                  <span className="text-sm font-bold text-amber-500">
                    {"★".repeat(r.rating || 0)}{"☆".repeat(5 - (r.rating || 0))}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}