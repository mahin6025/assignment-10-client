"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { adminApi, unwrapList } from "@/app/lib/api";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadUsers = async (q = "") => {
    setLoading(true);
    try {
      const res = await adminApi.users(q);
      setUsers(unwrapList(res));
    } catch (err) {
      toast.error(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadUsers(search);
  };

  const handleAction = async (id, action) => {
    try {
      await action(id);
      toast.success("Action completed");
      loadUsers(search);
    } catch (err) {
      toast.error(err.message || "Action failed");
    }
  };

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">Manage Users</h1>
        <p className="mt-1 text-sm text-slate-600">
          Search users, ban/unban, and promote buyers to sellers.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-5 flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
        />
        <button
          type="submit"
          className="rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
        >
          Search
        </button>
      </form>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-20 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No users found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u._id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-extrabold text-[#0b132b]">
                      {u.name || "Unnamed User"}
                    </p>
                    <StatusBadge status={u.role} />
                    {u.isBanned && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-700">
                        Banned
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{u.email}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {u.phone || "No phone"} • {u.address || "No address"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {u.role !== "seller" && u.role !== "admin" && (
                    <button
                      type="button"
                      onClick={() => handleAction(u._id, adminApi.promoteUser)}
                      className="rounded-lg bg-[#157a47] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#11633a]"
                    >
                      Promote to Seller
                    </button>
                  )}

                  {!u.isBanned ? (
                    <button
                      type="button"
                      onClick={() => handleAction(u._id, adminApi.banUser)}
                      className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                    >
                      Ban
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleAction(u._id, adminApi.unbanUser)}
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