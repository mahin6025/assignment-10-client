"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { orderApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function SellerSalesPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shippingId, setShippingId] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await orderApi.mySales();
      setOrders(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load sales");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleShip = async (id) => {
    setShippingId(id);
    try {
      await orderApi.markShipped(id);
      toast.success("Order marked as shipped");
      setOrders((prev) =>
        prev.map((o) =>
          o._id === id
            ? {
                ...o,
                orderStatus: "shipped",
                timeline: [
                  ...(o.timeline || []),
                  { status: "shipped", at: new Date().toISOString() },
                ],
              }
            : o
        )
      );
    } catch (err) {
      toast.error(err.message || "Could not mark as shipped");
    } finally {
      setShippingId(null);
    }
  };

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          My Sales
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Orders received for your listings.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No sales yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => {
            const snap = o.listingSnapshot || {};
            const canShip = o.orderStatus === "placed";

            return (
              <div
                key={o._id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={snap.image || "/banner.png"}
                      alt={snap.title || "Item"}
                      className="h-16 w-16 rounded-xl border border-slate-200 object-cover sm:h-20 sm:w-20"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        Order #{o.orderNumber || o._id?.slice(-6)}
                      </p>
                      <p className="mt-0.5 truncate text-base font-extrabold text-[#0b132b]">
                        {snap.title || "Listing"}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Buyer: {o.buyerName || o.buyerEmail}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        <StatusBadge status={o.orderStatus} />
                        <StatusBadge status={o.paymentStatus} />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <p className="text-xl font-black text-[#0b132b]">
                      ${Number(o.amount || 0).toFixed(2)}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {canShip && (
                        <button
                          type="button"
                          onClick={() => handleShip(o._id)}
                          disabled={shippingId === o._id}
                          className="rounded-lg bg-[#157a47] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#11633a] disabled:opacity-60"
                        >
                          {shippingId === o._id
                            ? "Updating..."
                            : "Mark as Shipped"}
                        </button>
                      )}
                      <Link
                        href={`/dashboard/user/orders/${o._id}`}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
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