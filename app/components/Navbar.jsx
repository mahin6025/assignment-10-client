"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Product Listing", href: "/products" },
  { name: "Categories", href: "/categories" }, // Explore Categories পেজে যাবে
  { name: "About us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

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

          {/* Right: Auth Buttons */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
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

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4">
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
          </div>
        )}
      </div>
    </header>
  );
}