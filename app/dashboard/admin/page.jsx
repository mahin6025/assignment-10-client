"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { adminApi, unwrapData } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function AdminOverviewPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await adminApi.stats();
        if (active) setStats(unwrapData(res));
      } catch (err) {
        toast.error(err.message || "Failed to load admin stats");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const cards = stats
    ? [
        {
          label: "Total Users",
          value: stats.totalUsers,
          href: "/dashboard/admin/users",
        },
        {
          label: "Total Sellers",
          value: stats.totalSellers,
          sub: `${stats.pendingSellers} pending`,
          href: "/dashboard/admin/sellers",
        },
        {
          label: "Total Listings",
          value: stats.totalListings,
          sub: `Active ${stats.activeListings} • Pending ${stats.pendingListings} • Sold ${stats.soldListings}`,
          href: "/dashboard/admin/listings",
        },
        {
          label: "Total Orders",
          value: stats.totalOrders,
          href: "/dashboard/admin/orders",
        },
        {
          label: "Total Revenue",
          value: `$${Number(stats.totalRevenue || 0).toFixed(2)}`,
          href: "/dashboard/admin/transactions",
        },
      ]
    : [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Admin <span className="text-[#157a47]">Overview</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Platform-wide statistics aggregated from MongoDB.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {cards.map((c) => (
              <Link
                key={c.label}
                href={c.href}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#157a47]/40 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {c.label}
                </p>

                <div>
                  <p className="mt-2 text-2xl font-black leading-tight text-[#0b132b] sm:text-3xl">
                    {c.value}
                  </p>

                  {c.sub && (
                    <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                      {c.sub}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0b132b]">
                Recent Orders
              </h2>
              <Link
                href="/dashboard/admin/orders"
                className="text-sm font-bold text-[#157a47] hover:underline"
              >
                View all →
              </Link>
            </div>

            {stats?.recentOrders?.length ? (
              <div className="space-y-3">
                {stats.recentOrders.map((o) => (
                  <div
                    key={o._id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0b132b]">
                        {o.listingSnapshot?.title || "Order"}
                      </p>
                      <p className="text-xs text-slate-500">
                        Buyer: {o.buyerName || o.buyerEmail} • Seller:{" "}
                        {o.sellerName || o.sellerEmail}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-black text-[#0b132b]">
                        ${Number(o.amount || 0).toFixed(2)}
                      </p>
                      <StatusBadge status={o.orderStatus} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">No orders yet.</p>
            )}
          </div>

          {/* Monthly Trends */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-base font-extrabold text-[#0b132b]">
                Monthly Orders Trend
              </h3>
              {stats?.monthlyOrders?.length ? (
                <ul className="mt-4 space-y-2 text-sm">
                  {stats.monthlyOrders.map((m) => (
                    <li
                      key={m._id}
                      className="flex justify-between rounded-lg bg-slate-50 px-3 py-2"
                    >
                      <span className="font-semibold text-slate-700">
                        {m._id}
                      </span>
                      <span className="font-bold text-[#157a47]">
                        {m.count} orders • ${Number(m.revenue || 0).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-500">No data yet.</p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h3 className="text-base font-extrabold text-[#0b132b]">
                Monthly Listings Trend
              </h3>
              {stats?.monthlyListings?.length ? (
                <ul className="mt-4 space-y-2 text-sm">
                  {stats.monthlyListings.map((m) => (
                    <li
                      key={m._id}
                      className="flex justify-between rounded-lg bg-slate-50 px-3 py-2"
                    >
                      <span className="font-semibold text-slate-700">
                        {m._id}
                      </span>
                      <span className="font-bold text-[#157a47]">
                        {m.count} listings
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-slate-500">No data yet.</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
