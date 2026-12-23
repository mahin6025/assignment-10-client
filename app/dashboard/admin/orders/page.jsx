"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { adminApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await adminApi.orders();
      setOrders(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleRefund = async (id) => {
    try {
      await adminApi.refundOrder(id);
      toast.success("Order refunded");
      loadOrders();
    } catch (err) {
      toast.error(err.message || "Refund failed");
    }
  };

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const stOk =
        statusFilter === "all" ||
        (o.orderStatus || "").toLowerCase() === statusFilter;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        (o.orderNumber || "").toLowerCase().includes(q) ||
        (o._id || "").toLowerCase().includes(q) ||
        (o.buyerEmail || "").toLowerCase().includes(q) ||
        (o.listingSnapshot?.title || "").toLowerCase().includes(q);
      return stOk && qOk;
    });
  }, [orders, search, statusFilter]);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Manage Orders
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          View all platform orders and handle refunds.
        </p>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by order ID, buyer, or product..."
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#157a47]"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#157a47]"
        >
          <option value="all">All Status</option>
          <option value="placed">Placed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          No orders found.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((o) => (
            <div
              key={o._id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Order #{o.orderNumber || o._id?.slice(-6)} •{" "}
                    {o.createdAt ? new Date(o.createdAt).toLocaleDateString() : ""}
                  </p>
                  <p className="mt-0.5 truncate text-base font-extrabold text-[#0b132b]">
                    {o.listingSnapshot?.title || "Listing"}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Buyer: {o.buyerName || "—"} ({o.buyerEmail || "—"})
                  </p>
                  <p className="text-xs text-slate-600">
                    Seller: {o.sellerName || "—"} ({o.sellerEmail || "—"})
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <StatusBadge status={o.orderStatus} />
                    <StatusBadge status={o.paymentStatus} />
                  </div>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <p className="text-xl font-black text-[#0b132b]">
                    ${Number(o.amount || 0).toFixed(2)}
                  </p>
                  {o.paymentStatus === "paid" && o.orderStatus !== "cancelled" && (
                    <button
                      type="button"
                      onClick={() => handleRefund(o._id)}
                      className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                    >
                      Refund
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}