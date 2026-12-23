"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession } from "@/app/lib/auth-client";
import { userApi } from "@/app/lib/api";

export default function BecomeSellerPage() {
  const router = useRouter();
  const { data: session, refetch } = useSession();
  const user = session?.user;

  const [form, setForm] = useState({
    businessName: "",
    businessDescription: "",
    contactInfo: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.role === "seller") {
      router.replace("/dashboard/seller");
    }
  }, [user, router]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.businessName.trim() || !form.businessDescription.trim()) {
      toast.error("Please fill in business name and description");
      return;
    }

    setLoading(true);
    try {
      await userApi.becomeSeller({
        businessName: form.businessName.trim(),
        businessDescription: form.businessDescription.trim(),
        contactInfo: form.contactInfo.trim(),
        address: form.address.trim(),
      });
      toast.success("Seller application submitted! Please wait for admin approval.");
      await refetch?.();
      setForm({ businessName: "", businessDescription: "", contactInfo: "", address: "" });
    } catch (err) {
      toast.error(err.message || "Could not submit application");
    } finally {
      setLoading(false);
    }
  };

  const status = user?.sellerApplicationStatus;
  const isPending = status === "pending";
  const isApproved = status === "approved";
  const isRejected = status === "rejected";

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Become a <span className="text-[#157a47]">Seller</span>
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Apply to start selling pre-owned items on ShopSphere.
        </p>
      </div>

      {/* Status banners */}
      {isApproved && (
        <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <p className="text-sm font-bold text-emerald-800">
            ✓ Your seller application was approved!
          </p>
          <Link
            href="/dashboard/seller"
            className="mt-3 inline-flex rounded-xl bg-[#157a47] px-4 py-2 text-sm font-bold text-white hover:bg-[#11633a]"
          >
            Go to Seller Dashboard
          </Link>
        </div>
      )}

      {isPending && (
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <p className="text-sm font-bold text-amber-800">
            ⏳ Your seller application is pending admin approval.
          </p>
          <p className="mt-1 text-xs text-amber-700">
            You&apos;ll be notified once our team reviews your application.
          </p>
        </div>
      )}

      {isRejected && (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="text-sm font-bold text-red-800">
            ✕ Your previous application was rejected.
          </p>
          <p className="mt-1 text-xs text-red-700">
            You can reapply below with updated information.
          </p>
        </div>
      )}

      {!isApproved && !isPending && (
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="space-y-4">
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
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Business Description
              </label>
              <textarea
                name="businessDescription"
                rows={4}
                value={form.businessDescription}
                onChange={handleChange}
                placeholder="Tell buyers what kind of pre-loved items you sell..."
                required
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

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Your city / region"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-[#157a47] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#11633a] disabled:opacity-60 sm:text-base"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      )}
    </div>
  );
}