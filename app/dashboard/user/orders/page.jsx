"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { orderApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await orderApi.myOrders();
        if (active) setOrders(unwrapList(res));
      } catch (err) {
        toast.error(err.message || "Failed to load orders");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const filtered = filter === "all"
    ? orders
    : orders.filter((o) => (o.orderStatus || "").toLowerCase() === filter);

  const handleDeliver = async (id) => {
    try {
      await orderApi.markDelivered(id);
      toast.success("Order marked as delivered");
      setOrders((prev) =>
        prev.map((o) =>
          o._id === id
            ? {
                ...o,
                orderStatus: "delivered",
                timeline: [
                  ...(o.timeline || []),
                  { status: "delivered", at: new Date().toISOString() },
                ],
              }
            : o
        )
      );
    } catch (err) {
      toast.error(err.message || "Could not mark as delivered");
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">My Orders</h1>
          <p className="mt-1 text-sm text-slate-600">Track all your purchases.</p>
        </div>

        <div className="flex gap-2">
          {["all", "placed", "shipped", "delivered"].map((f) => (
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

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No orders found in this filter.</p>
          <Link
            href="/products"
            className="mt-4 inline-flex rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const snap = order.listingSnapshot || {};
            const image = snap.image || order.listingImage || "/banner.png";
            const canDeliver = order.orderStatus === "shipped";

            return (
              <div
                key={order._id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={snap.title || "Item"}
                      className="h-16 w-16 rounded-xl border border-slate-200 object-cover sm:h-20 sm:w-20"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        Order #{order.orderNumber || order._id?.slice(-6)}
                      </p>
                      <p className="mt-0.5 truncate text-base font-extrabold text-[#0b132b]">
                        {snap.title || "Untitled Listing"}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <StatusBadge status={order.orderStatus} />
                        <StatusBadge status={order.paymentStatus} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="text-xl font-black text-[#0b132b]">
                      ${Number(order.amount || 0).toFixed(2)}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {canDeliver && (
                        <button
                          type="button"
                          onClick={() => handleDeliver(order._id)}
                          className="rounded-lg bg-[#157a47] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#11633a]"
                        >
                          Mark as Delivered
                        </button>
                      )}
                      <Link
                        href={`/dashboard/user/orders/${order._id}`}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47] hover:text-[#157a47]"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}