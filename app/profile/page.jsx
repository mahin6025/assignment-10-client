"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession, authClient } from "@/app/lib/auth-client";

function roleLabel(role) {
  if (role === "admin") return "Admin";
  if (role === "seller") return "Seller";
  return "Buyer";
}

export default function ProfileSettingsPage() {
  const router = useRouter();
  const { data: session, isPending, refetch } = useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);

  const user = session?.user;

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setImage(user.image || "");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    setSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: name.trim(),
        image: image.trim(),
      });

      if (error) {
        toast.error(error.message || "Failed to update profile");
        return;
      }

      await refetch();
      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Something went wrong. Try again.");
    } finally {
      setSaving(false);
    }
  };

  if (isPending || !user) {
    return <div className="min-h-[60vh]" />;
  }

  const role = user.role || "buyer";

  return (
    <main className="w-full bg-slate-50/60 py-10 sm:py-14">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-black text-[#0b132b] sm:text-4xl">
            Profile Settings
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Manage your display name and profile image. Your account role is managed by admin.
          </p>

          {/* Account Info Card */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Account Role</p>
                <p className="mt-1 text-lg font-black text-[#0b132b]">
                  {roleLabel(role)}
                </p>
              </div>

              {role === "seller" && (
                <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                  user.approvalStatus === "approved"
                    ? "bg-emerald-100 text-emerald-700"
                    : user.approvalStatus === "rejected"
                    ? "bg-red-100 text-red-700"
                    : "bg-amber-100 text-amber-700"
                }`}>
                  {user.approvalStatus || "pending"}
                </span>
              )}
            </div>

            <p className="mt-3 text-sm text-slate-600">
              Email: <span className="font-semibold text-slate-900">{user.email}</span>
            </p>
          </div>

          {/* Edit Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-800">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-slate-800">
                Profile Image URL
              </label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
              {image && (
                <img
                  src={image}
                  alt="Preview"
                  className="mt-3 h-16 w-16 rounded-full border border-slate-200 object-cover"
                />
              )}
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-full bg-[#157a47] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#11633a] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}