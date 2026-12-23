"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { adminApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await adminApi.transactions();
        if (active) setTransactions(unwrapList(res));
      } catch (err) {
        toast.error(err.message || "Failed to load transactions");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  const totalRevenue = transactions
    .filter((t) => t.status === "success")
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Transactions
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Platform-wide payment transactions and revenue monitoring.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Total Transactions</p>
          <p className="mt-2 text-2xl font-black text-[#0b132b]">{transactions.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-500">Successful Revenue</p>
          <p className="mt-2 text-2xl font-black text-[#157a47]">
            ${totalRevenue.toFixed(2)}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-20 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
          No transactions yet.
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((t) => (
            <div
              key={t._id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-extrabold text-[#0b132b]">
                    Txn #{t.transactionId || t._id?.slice(-6)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Order #{t.orderId || "—"} • Method: {t.method || "mock"}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Buyer: {t.buyerEmail || t.buyerName || "—"} • Seller:{" "}
                    {t.sellerEmail || t.sellerName || "—"}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-lg font-black text-[#0b132b]">
                    ${Number(t.amount || 0).toFixed(2)}
                  </p>
                  <StatusBadge status={t.status || "success"} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}