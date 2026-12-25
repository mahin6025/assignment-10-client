"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/app/lib/auth-client";
import { adminApi } from "@/app/lib/api";

export default function AdminProfilePage() {
  const { data: session, refetch } = useSession();
  const user = session?.user;

  const [form, setForm] = useState({
    name: "",
    image: "",
    phone: "",
    address: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        image: user.image || "",
        phone: user.phone || "",
        address: user.address || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }

    setSaving(true);
    try {
      await adminApi.updateProfile({
        name: form.name.trim(),
        image: form.image.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
       await refetch?.({ query: { disableCookieCache: true } });
      toast.success("Admin profile updated successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = (user?.name || user?.email || "A").slice(0, 2).toUpperCase();

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Admin <span className="text-[#0b132b]">Profile</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your admin account information.
        </p>
      </div>

      <div className="max-w-2xl">
        {/* Summary Card */}
        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt=""
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0b132b] text-lg font-bold text-white">
              {initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold text-[#0b132b]">
              {user?.name || "Admin"}
            </p>
            <p className="truncate text-sm text-slate-600">{user?.email}</p>
            <span className="mt-1 inline-flex rounded-full bg-[#0b132b] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
              Admin
            </span>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#0b132b] focus:ring-2 focus:ring-[#0b132b]/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Profile Image URL
            </label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/avatar.jpg"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#0b132b] focus:ring-2 focus:ring-[#0b132b]/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+880 1234 567890"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#0b132b] focus:ring-2 focus:ring-[#0b132b]/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Address
            </label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Dhaka, Bangladesh"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#0b132b] focus:ring-2 focus:ring-[#0b132b]/20"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-full bg-[#0b132b] px-6 py-3.5 text-base font-bold text-white hover:bg-[#1a2540] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}