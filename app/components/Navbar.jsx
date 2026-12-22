"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Product Listing", href: "/products" },
  { name: "About us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const categories = [
  { name: "Electronics", href: "/products?category=electronics" },
  { name: "Fashion", href: "/products?category=fashion" },
  { name: "Home & Living", href: "/products?category=home" },
  { name: "Accessories", href: "/products?category=accessories" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 py-3 backdrop-blur-md">
      {/* Central Container: AWS-style Left & Right Gap */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 shadow-[0_2px_12px_rgba(15,23,42,0.05)] sm:px-6 lg:h-[72px]">
          
          {/* Left Side: Logo + Divider + Desktop Menu */}
          <div className="flex items-center gap-6 lg:gap-10">
            {/* Logo */}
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

            {/* Vertical Divider (Desktop only) */}
            <span className="hidden h-7 w-px bg-slate-200 lg:block" />

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
              {/* Home */}
              <Link
                href="/"
                className={`relative py-1 text-[15px] font-semibold transition-colors ${
                  isActive("/")
                    ? "text-[#157a47]"
                    : "text-slate-800 hover:text-[#157a47]"
                }`}
              >
                Home
                {isActive("/") && (
                  <span className="absolute -bottom-1.5 left-0 h-[2.5px] w-full rounded-full bg-[#157a47]" />
                )}
              </Link>

              {/* Product Listing */}
              <Link
                href="/products"
                className={`relative py-1 text-[15px] font-semibold transition-colors ${
                  isActive("/products")
                    ? "text-[#157a47]"
                    : "text-slate-800 hover:text-[#157a47]"
                }`}
              >
                Product Listing
                {isActive("/products") && (
                  <span className="absolute -bottom-1.5 left-0 h-[2.5px] w-full rounded-full bg-[#157a47]" />
                )}
              </Link>

              {/* Categories Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCategoryOpen(true)}
                onMouseLeave={() => setCategoryOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setCategoryOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 py-1 text-[15px] font-semibold text-slate-800 transition-colors hover:text-[#157a47]"
                >
                  Categories
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${
                      categoryOpen ? "rotate-180" : ""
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

                {categoryOpen && (
                  <div className="absolute left-0 top-full z-50 pt-3">
                    <div className="w-52 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                      {categories.map((cat) => (
                        <Link
                          key={cat.name}
                          href={cat.href}
                          onClick={() => setCategoryOpen(false)}
                          className="block px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#157a47]"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* About us */}
              <Link
                href="/about"
                className={`relative py-1 text-[15px] font-semibold transition-colors ${
                  isActive("/about")
                    ? "text-[#157a47]"
                    : "text-slate-800 hover:text-[#157a47]"
                }`}
              >
                About us
                {isActive("/about") && (
                  <span className="absolute -bottom-1.5 left-0 h-[2.5px] w-full rounded-full bg-[#157a47]" />
                )}
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className={`relative py-1 text-[15px] font-semibold transition-colors ${
                  isActive("/contact")
                    ? "text-[#157a47]"
                    : "text-slate-800 hover:text-[#157a47]"
                }`}
              >
                Contact
                {isActive("/contact") && (
                  <span className="absolute -bottom-1.5 left-0 h-[2.5px] w-full rounded-full bg-[#157a47]" />
                )}
              </Link>
            </nav>
          </div>

          {/* Right Side: Auth Buttons (Desktop) */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-600 hover:bg-slate-50"
            >
              <svg
                className="h-4 w-4 text-slate-800"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-3.6 0-7.5 1.8-7.5 5.25V21h15v-1.5c0-3.45-3.9-5.25-7.5-5.25Z" />
              </svg>
              Login
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[#157a47] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#11633a]"
            >
              <svg
                className="h-4 w-4 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M10 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.33 0-6 1.67-6 4v1h12v-1c0-2.33-2.67-4-6-4Zm9-3V9h-2v2h-2v2h2v2h2v-2h2v-2h-2Z" />
              </svg>
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-50 lg:hidden"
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

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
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

              {/* Mobile Categories Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setCategoryOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Categories
                  <svg
                    className={`h-4 w-4 transition-transform ${
                      categoryOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {categoryOpen && (
                  <div className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-slate-200 pl-3">
                    {categories.map((cat) => (
                      <Link
                        key={cat.name}
                        href={cat.href}
                        onClick={() => {
                          setCategoryOpen(false);
                          setMenuOpen(false);
                        }}
                        className="rounded-md px-2 py-2 text-sm font-medium text-slate-600 hover:text-[#157a47]"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Auth Buttons */}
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