"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/app/lib/auth-client";
import DashboardSidebar from "@/app/components/dashboard/DashboardSidebar";

function DashboardLayoutContent({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending, refetch } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // একই pathname-এ বারবার refetch না করার জন্য
  const refreshedForPath = useRef("");

  const user = session?.user;
  const role = user?.role || "buyer";

  // পেজ/রুট বদলালে সেশন ফ্রেশ করার চেষ্টা (ক্যাশ বাইপাস)
  useEffect(() => {
    if (isPending || !user) return;
    if (refreshedForPath.current === pathname) return;

    refreshedForPath.current = pathname;
    refetch?.({ query: { disableCookieCache: true } }).catch(() => {});
  }, [isPending, user, pathname, refetch]);

  useEffect(() => {
    if (isPending) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    // /dashboard বা /dashboard/ এ এলে রোল অনুযায়ী রিডাইরেক্ট
    if (pathname === "/dashboard" || pathname === "/dashboard/") {
      if (role === "admin") router.replace("/dashboard/admin");
      else if (role === "seller") router.replace("/dashboard/seller");
      else router.replace("/dashboard/user");
      return;
    }

    // Role-path guard
    if (role === "buyer" && !pathname.startsWith("/dashboard/user")) {
      router.replace("/dashboard/user");
    } else if (role === "seller" && !pathname.startsWith("/dashboard/seller")) {
      router.replace("/dashboard/seller");
    } else if (role === "admin" && !pathname.startsWith("/dashboard/admin")) {
      router.replace("/dashboard/admin");
    }
  }, [isPending, user, role, pathname, router]);

  const isAuthLoading = isPending || !user;
  const isSellerBlocked =
    Boolean(user) && role === "seller" && user.approvalStatus !== "approved";
  const isBlocked = isAuthLoading || isSellerBlocked;
  const isRejected = user?.approvalStatus === "rejected";

  return (
    <div className="min-h-screen bg-slate-50/60">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar শুধু ব্লক না থাকলে দেখাবে */}
          {!isBlocked && (
            <DashboardSidebar
              role={role}
              open={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          )}

          <div className="min-w-0 flex-1">
            {/* Mobile header */}
            {!isBlocked && (
              <div className="mb-4 flex items-center gap-3 lg:hidden">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700"
                  aria-label="Open menu"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
                <span className="text-sm font-semibold text-slate-600">
                  Dashboard
                </span>
              </div>
            )}

            {/* 
              Next.js Instant Navigation-এর জন্য {children} সবসময় রেন্ডার হতে হবে।
              তাই ব্লক অবস্থায় DOM থেকে সরানোর বদলে শুধু visually hidden করা হচ্ছে।
            */}
            <div
              className={isBlocked ? "hidden" : "block"}
              aria-hidden={isBlocked || undefined}
            >
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Auth Loading Overlay */}
      {isAuthLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/85 backdrop-blur-sm">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#157a47] border-t-transparent" />
        </div>
      )}

      {/* Pending / Rejected Seller Overlay */}
      {!isAuthLoading && isSellerBlocked && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-50/90 p-4 backdrop-blur-sm">
          <div className="mx-auto w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                isRejected
                  ? "bg-red-100 text-red-600"
                  : "bg-amber-100 text-amber-600"
              }`}
            >
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            <h1 className="mt-5 text-2xl font-black text-[#0b132b]">
              {isRejected
                ? "Application Rejected"
                : "Seller Account Pending"}
            </h1>

            <p className="mt-3 text-sm text-slate-600">
              {isRejected
                ? "Unfortunately your seller application was rejected. Please contact support for more information."
                : "Your seller account is currently under review by our admin team. You will be able to access the seller dashboard once approved."}
            </p>

            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#157a47] border-t-transparent" />
        </div>
      }
    >
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}