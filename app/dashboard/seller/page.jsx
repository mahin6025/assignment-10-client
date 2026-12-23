"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { sellerApi, unwrapData } from "@/app/lib/api";
import { useSession, signOut } from "@/app/lib/auth-client";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function SellerOverviewPage() {
  const router = useRouter();
  const { data: session, isPending, refetch } = useSession();
  const user = session?.user;
  const role = user?.role;

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  const loadStats = useCallback(async () => {
    setLoading(true);
    setAccessDenied(false);
    try {
      const res = await sellerApi.stats();
      setStats(unwrapData(res));
    } catch (err) {
      if (err?.message?.toLowerCase().includes("seller access")) {
        setAccessDenied(true);
      } else {
        toast.error(err.message || "Failed to load seller stats");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    // সেশন ফ্রেশ করার চেষ্টা (ক্যাশ বাইপাস করে)
    (async () => {
      try {
        await refetch?.({ query: { disableCookieCache: true } });
      } catch {
        // ignore refetch error
      }
    })();
  }, [isPending, refetch]);

  useEffect(() => {
    if (isPending) return;

    if (role === "seller" || role === "admin") {
      loadStats();
    } else {
      setLoading(false);
      setAccessDenied(true);
    }
  }, [isPending, role, loadStats]);

  const handleRefreshSession = async () => {
    try {
      await refetch?.({ query: { disableCookieCache: true } });
      toast.success("Session refreshed. Checking access...");
      if (role === "seller" || role === "admin") {
        loadStats();
      } else {
        toast.error("Still showing Buyer role. Please log out and log back in.");
      }
    } catch {
      toast.error("Could not refresh session");
    }
  };

  const handleRelogin = async () => {
    try {
      await signOut();
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Logout failed");
    }
  };

  const cards = stats
    ? [
        {
          label: "Total Listings",
          value: stats.totalListings,
          sub: `Active ${stats.activeListings} • Pending ${stats.pendingListings} • Sold ${stats.soldListings}`,
          href: "/dashboard/seller/listings",
        },
        {
          label: "Total Orders",
          value: stats.totalOrders,
          href: "/dashboard/seller/sales",
        },
        {
          label: "Total Revenue",
          value: `$${Number(stats.totalRevenue || 0).toFixed(2)}`,
          href: "/dashboard/seller/sales",
        },
        {
          label: "Pending Shipments",
          value: stats.pendingShipments,
          href: "/dashboard/seller/sales",
        },
      ]
    : [];

  if (isPending) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 animate-pulse rounded-2xl bg-white" />
        ))}
      </div>
    );
  }

  // যদি রোল তখনো seller না হয় (পুরোনো JWT ক্যাশের কারণে)
  if (accessDenied) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="mt-4 text-xl font-black text-[#0b132b]">
          Seller Access Required
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          আপনার অ্যাকাউন্ট এখনো পুরোনো <strong>Buyer</strong> সেশনে আছে (সম্ভবত অ্যাডমিন অ্যাপ্রুভালের পর একবার লগআউট-লগইন করা হয়নি)। নতুন Seller টোকেন পেতে নিচের বাটনে ক্লিক করুন।
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleRefreshSession}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-[#157a47]"
          >
            Refresh Session
          </button>
          <button
            type="button"
            onClick={handleRelogin}
            className="rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
          >
            Logout & Login Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Welcome,{" "}
          <span className="text-[#157a47]">
            {user?.businessName || user?.name || "Seller"}
          </span>
          !
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Here&apos;s an overview of your seller activity on ShopSphere.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                  <p className="mt-2 text-2xl font-black text-[#0b132b] sm:text-3xl">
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
                href="/dashboard/seller/sales"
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
                        Buyer: {o.buyerName || o.buyerEmail}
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

          {/* Quick Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dashboard/seller/create"
              className="inline-flex items-center gap-2 rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
            >
              + Create Listing
            </Link>
            <Link
              href="/dashboard/seller/listings"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-[#157a47]"
            >
              Manage Listings
            </Link>
          </div>
        </>
      )}
    </div>
  );
}