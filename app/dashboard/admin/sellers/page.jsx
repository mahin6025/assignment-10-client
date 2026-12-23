"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { adminApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

const FILTERS = ["pending", "approved", "rejected", "all"];

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState([]);
  const [filter, setFilter] = useState("pending");
  const [loading, setLoading] = useState(true);

  const loadSellers = async (status) => {
    setLoading(true);
    try {
      const res = await adminApi.sellers(status);
      setSellers(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load sellers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSellers(filter);
  }, [filter]);

  const handleAction = async (id, action) => {
    try {
      await action(id);
      toast.success("Action completed");
      loadSellers(filter);
    } catch (err) {
      toast.error(err.message || "Action failed");
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">Manage Sellers</h1>
          <p className="mt-1 text-sm text-slate-600">
            Review seller applications, approve or reject, and suspend accounts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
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
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : sellers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No sellers found in this filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sellers.map((s) => (
            <div key={s._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-extrabold text-[#0b132b]">
                      {s.businessName || s.name || "Seller"}
                    </p>
                    <StatusBadge status={s.approvalStatus || "pending"} />
                    {s.isBanned && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-700">
                        Banned
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {s.name} • {s.email}
                  </p>
                  {s.businessDescription && (
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {s.businessDescription}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-slate-500">
                    {s.contactInfo || "—"} • {s.address || "—"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {s.approvalStatus === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleAction(s._id, adminApi.approveSeller)}
                        className="rounded-lg bg-[#157a47] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#11633a]"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction(s._id, adminApi.rejectSeller)}
                        className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {s.approvalStatus === "approved" && !s.isBanned && (
                    <button
                      type="button"
                      onClick={() => handleAction(s._id, adminApi.banUser)}
                      className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                    >
                      Suspend / Ban
                    </button>
                  )}

                  {s.isBanned && (
                    <button
                      type="button"
                      onClick={() => handleAction(s._id, adminApi.unbanUser)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-[#157a47]"
                    >
                      Unban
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