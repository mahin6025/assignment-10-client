"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSession, signOut } from "@/app/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Product Listing", href: "/products" },
  { name: "Categories", href: "/categories" },
  { name: "About us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function roleLabel(role) {
  if (role === "admin") return "Admin";
  if (role === "seller") return "Seller";
  return "Buyer";
}

function roleBadgeClass(role) {
  if (role === "admin") return "bg-[#0b132b] text-white";
  if (role === "seller") return "bg-[#157a47] text-white";
  return "bg-[#eaf5eb] text-[#157a47]";
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const { data: session, isPending } = useSession();
  const user = session?.user;

  // ✅ Role Normalization (পুরোনো "sell"/"buy" ভ্যালু হ্যান্ডেল করে)
  const rawRole = user?.role || "buyer";
  const role =
    rawRole === "sell"
      ? "seller"
      : rawRole === "buy"
      ? "buyer"
      : rawRole;

  // ✅ Role অনুযায়ী Dashboard ও Profile রুট
  const dashboardHref =
    role === "admin"
      ? "/dashboard/admin"
      : role === "seller"
      ? "/dashboard/seller"
      : "/dashboard/user";

  const profileHref =
    role === "admin"
      ? "/dashboard/admin/profile"   // 👈 Admin Profile পেজ (ফিক্স)
      : role === "seller"
      ? "/dashboard/seller/profile"
      : "/dashboard/user/profile";

  // রুট চেঞ্জ হলে ড্রপডাউন ও মোবাইল মেনু বন্ধ হবে
  useEffect(() => {
    setProfileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  // বাইরে ক্লিক করলে প্রোফাইল ড্রপডাউন বন্ধ হবে
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
      setProfileOpen(false);
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to log out");
    }
  };

  const initials = (user?.name || user?.email || "U")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 py-3 backdrop-blur-md">
      {/* Central Container: 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 shadow-[0_2px_12px_rgba(15,23,42,0.05)] sm:px-6 lg:h-[72px]">
          
          {/* Left: Logo + Divider */}
          <div className="flex shrink-0 items-center gap-5">
            <Link href="/" className="flex shrink-0 items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="ShopSphere Logo"
                width={40}
                height={40}
                className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                priority
              />
              <span className="text-xl font-extrabold tracking-tight sm:text-[22px]">
                <span className="text-slate-900">Shop</span>
                <span className="text-[#157a47]">Sphere</span>
              </span>
            </Link>
            <span className="hidden h-7 w-px bg-slate-200 lg:block" />
          </div>

          {/* Center: Navigation */}
          <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex xl:gap-14">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 text-[15px] font-semibold transition-colors ${
                    active
                      ? "text-[#157a47]"
                      : "text-slate-800 hover:text-[#157a47]"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 h-[2.5px] w-full rounded-full bg-[#157a47]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Auth / Profile (Desktop) */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            {isPending ? (
              <div className="h-10 w-24 animate-pulse rounded-lg bg-slate-100" />
            ) : user ? (
              <div className="relative" ref={profileRef}>
                {/* Profile Trigger Button */}
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-1.5 pr-3 transition hover:border-[#157a47]/50"
                >
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#157a47] text-xs font-bold text-white">
                      {initials}
                    </span>
                  )}

                  <span className="max-w-[110px] truncate text-sm font-semibold text-slate-800">
                    {user.name || user.email}
                  </span>

                  <svg
                    className={`h-4 w-4 text-slate-500 transition-transform ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute right-0 z-[60] mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                    {/* User Info */}
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {user.name || "User"}
                        </p>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${roleBadgeClass(
                            role
                          )}`}
                        >
                          {roleLabel(role)}
                        </span>
                      </div>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>

                      {/* Seller pending status hint */}
                      {role === "seller" && user.approvalStatus !== "approved" && (
                        <span className="mt-1.5 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700">
                          {user.approvalStatus || "pending"}
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="py-1">
                      <Link
                        href={dashboardHref}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#157a47]"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 12l9-9 9 9M5 10v10h14V10"
                          />
                        </svg>
                        Dashboard
                      </Link>

                      <Link
                        href={profileHref}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#157a47]"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        Profile Settings
                      </Link>
                    </div>

                    {/* Logout */}
                    <div className="border-t border-slate-100 pt-1">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1"
                          />
                        </svg>
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-400 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-600 hover:bg-slate-50"
                >
                  <svg className="h-4 w-4 text-slate-800" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-3.6 0-7.5 1.8-7.5 5.25V21h15v-1.5c0-3.45-3.9-5.25-7.5-5.25Z" />
                  </svg>
                  Login
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#157a47] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#11633a]"
                >
                  <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.33 0-6 1.67-6 4v1h12v-1c0-2.33-2.67-4-6-4Zm9-3V9h-2v2h-2v2h2v2h2v-2h2v-2h-2Z" />
                  </svg>
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-[15px] font-semibold transition ${
                      active
                        ? "bg-[#157a47]/10 text-[#157a47]"
                        : "text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 border-t border-slate-200 pt-4">
              {user ? (
                <div className="flex flex-col gap-2">
                  {/* Mobile User Info */}
                  <div className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                    {user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.image}
                        alt=""
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#157a47] text-xs font-bold text-white">
                        {initials}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name || "User"}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${roleBadgeClass(
                        role
                      )}`}
                    >
                      {roleLabel(role)}
                    </span>
                  </div>

                  <Link
                    href={dashboardHref}
                    onClick={() => setMenuOpen(false)}
                    className="w-full rounded-lg bg-[#157a47] px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Dashboard
                  </Link>

                  <Link
                    href={profileHref}
                    onClick={() => setMenuOpen(false)}
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-800"
                  >
                    Profile Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full rounded-lg border border-red-300 px-4 py-2.5 text-sm font-semibold text-red-600"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-400 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#157a47] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#11633a]"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}