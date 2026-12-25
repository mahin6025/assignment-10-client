"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/app/lib/auth-client";
import { sellerApi } from "@/app/lib/api";

export default function SellerProfilePage() {
  const { data: session, refetch } = useSession();
  const user = session?.user;

  const [form, setForm] = useState({
    name: "",
    image: "",
    businessName: "",
    businessDescription: "",
    contactInfo: "",
    phone: "",
    address: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        image: user.image || "",
        businessName: user.businessName || "",
        businessDescription: user.businessDescription || "",
        contactInfo: user.contactInfo || "",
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
      await sellerApi.updateProfile(form);
     await refetch?.({ query: { disableCookieCache: true } });
      toast.success("Seller profile updated successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = (user?.name || user?.email || "S").slice(0, 2).toUpperCase();

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Seller <span className="text-[#157a47]">Profile</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your business information and personal details.
        </p>
      </div>

      <div className="max-w-2xl">
        {/* Summary */}
        <div className="mb-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt=""
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#157a47] text-lg font-bold text-white">
              {initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-lg font-extrabold text-[#0b132b]">
              {user?.businessName || user?.name || "Seller"}
            </p>
            <p className="truncate text-sm text-slate-600">{user?.email}</p>
            <span className="mt-1 inline-flex rounded-full bg-[#157a47] px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
              Seller
            </span>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          {/* Business Info */}
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-[#0b132b]">
              Business Information
            </h2>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Business Name
              </label>
              <input
                type="text"
                name="businessName"
                value={form.businessName}
                onChange={handleChange}
                placeholder="e.g. Green Finds Store"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Business Description
              </label>
              <textarea
                name="businessDescription"
                rows={3}
                value={form.businessDescription}
                onChange={handleChange}
                placeholder="Describe your store and what you sell..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Contact Info
              </label>
              <input
                type="text"
                name="contactInfo"
                value={form.contactInfo}
                onChange={handleChange}
                placeholder="Phone number or email"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>
          </div>

          {/* Personal Info */}
          <div className="space-y-4 border-t border-slate-200 pt-5">
            <h2 className="text-base font-extrabold text-[#0b132b]">
              Personal Details
            </h2>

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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-full bg-[#157a47] px-6 py-3.5 text-base font-bold text-white hover:bg-[#11633a] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}