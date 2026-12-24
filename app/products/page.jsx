"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Fixed 4 Categories
const CATEGORIES = ["Electronics", "Fashion", "Home & Living", "Accessories"];

function getConditionStyle(condition = "") {
  const value = condition.toLowerCase();

  if (value.includes("new") && !value.includes("like")) {
    return "bg-emerald-600 text-white";
  }
  if (value.includes("like new") || value.includes("refurbished")) {
    return "bg-teal-600 text-white";
  }
  if (value.includes("used") || value.includes("good") || value.includes("fair")) {
    return "bg-amber-500 text-white";
  }
  return "bg-slate-800 text-white";
}

function ProductListingContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCondition, setSelectedCondition] = useState("All");
  const [sortByPrice, setSortByPrice] = useState("default"); // 👈 নতুন state

  // Sync category from URL (?category=Electronics)
  useEffect(() => {
    if (!categoryParam) {
      setSelectedCategory("All");
      return;
    }

    const decoded = decodeURIComponent(categoryParam);
    const matched = CATEGORIES.find(
      (cat) => cat.toLowerCase() === decoded.toLowerCase()
    );
    setSelectedCategory(matched || "All");
  }, [categoryParam]);

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        const res = await fetch(`${API_URL}/products`, { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Failed to load products");
        }
        const data = await res.json();
        if (active) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (active) {
          toast.error("Could not load products. Make sure the server is running.");
          console.error(error);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  // Unique conditions from products
  const conditions = useMemo(() => {
    const set = new Set(
      products
        .map((p) => (p.condition || "").trim())
        .filter(Boolean)
    );
    return ["All", ...Array.from(set)];
  }, [products]);

  // Filtered + Sorted products
  const filteredProducts = useMemo(() => {
    const filtered = products.filter((item) => {
      const title = (item.title || item.name || "").toLowerCase();
      const desc = (item.description || "").toLowerCase();
      const location = (item.location || "").toLowerCase();
      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        title.includes(query) ||
        desc.includes(query) ||
        location.includes(query);

      const matchesCategory =
        selectedCategory === "All" ||
        (item.category || "").toLowerCase() === selectedCategory.toLowerCase();

      const matchesCondition =
        selectedCondition === "All" ||
        (item.condition || "").toLowerCase() === selectedCondition.toLowerCase();

      return matchesSearch && matchesCategory && matchesCondition;
    });

    // 👇 Price Sorting
    if (sortByPrice === "low-to-high") {
      return [...filtered].sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    }

    if (sortByPrice === "high-to-low") {
      return [...filtered].sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    }

    return filtered;
  }, [products, search, selectedCategory, selectedCondition, sortByPrice]);

  return (
    <main className="w-full bg-slate-50/60 py-8 sm:py-12">
      {/* Central Container: Same 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#157a47]">
              Marketplace
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-[#0b132b] sm:text-4xl">
              Product Listing
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Browse pre-owned items listed by sellers in your community.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#11633a]"
          >
            + Start Selling
          </Link>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
            {/* Search */}
            <div className="relative md:col-span-2 lg:col-span-3">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
                </svg>
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, description or location..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            {/* Fixed 4 Categories Filter */}
            <div className="lg:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Condition Filter */}
            <div className="lg:col-span-3">
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              >
                {conditions.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond === "All" ? "All Conditions" : cond}
                  </option>
                ))}
              </select>
            </div>

            {/* 👇 Price Sort Filter */}
            <div className="lg:col-span-3">
              <select
                value={sortByPrice}
                onChange={(e) => setSortByPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              >
                <option value="default">Sort by Price</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            Showing{" "}
            <span className="font-bold text-slate-900">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "listing" : "listings"}
          </p>
        </div>

        {/* Loading Skeletons */}
        {loading ? (
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-200" />
                <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-3 w-full animate-pulse rounded bg-slate-100" />
                <div className="mt-2 h-3 w-4/5 animate-pulse rounded bg-slate-100" />
                <div className="mt-5 h-9 w-full animate-pulse rounded-xl bg-slate-200" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          /* Empty State */
          <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf5eb] text-[#157a47]">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7m16 0v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5m16 0h-2.586a1 1 0 0 0-.707.293l-2.414 2.414a1 1 0 0 1-.707.293h-3.172a1 1 0 0 1-.707-.293l-2.414-2.414A1 1 0 0 0 6.586 13H4" />
              </svg>
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No products found
            </h2>
            <p className="mt-1 max-w-md text-sm text-slate-600">
              {products.length === 0
                ? "No sellers have listed any products yet. Be the first to list an item!"
                : "Try changing your search keyword or clearing the category/condition filters."}
            </p>
            <Link
              href="/dashboard"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
            >
              List a Product
            </Link>
          </div>
        ) : (
          /* Product Cards Grid */
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const id = product._id;
              const title = product.title || product.name || "Untitled Product";
              const description =
                product.description || "No description provided for this item.";
              const price =
                product.price !== undefined && product.price !== ""
                  ? `$${Number(product.price).toFixed(2)}`
                  : "Price N/A";
              const category = product.category || "General";
              const condition = product.condition || "Used";
              const location = product.location || "Location not specified";
              const image =
                product.image || product.imageUrl || "/banner.png";

              return (
                <article
                  key={id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Image + Condition Badge */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Condition Badge */}
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm ${getConditionStyle(
                        condition
                      )}`}
                    >
                      {condition}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    {/* Category Pill */}
                    <span className="w-fit rounded-md bg-[#eaf5eb] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#157a47]">
                      {category}
                    </span>

                    {/* Title */}
                    <h3 className="mt-2 line-clamp-1 text-base font-extrabold text-[#0b132b] sm:text-lg">
                      {title}
                    </h3>

                    {/* Short Description */}
                    <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {description}
                    </p>

                    {/* Seller Location */}
                    <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <svg
                        className="h-4 w-4 shrink-0 text-[#157a47]"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                      </svg>
                      <span className="line-clamp-1">{location}</span>
                    </div>

                    {/* Price + View Details */}
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                      <span className="text-lg font-black text-[#0b132b] sm:text-xl">
                        {price}
                      </span>

                      <Link
                        href={`/products/${id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#157a47] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#11633a] sm:text-sm"
                      >
                        <span>View Details</span>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.4}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 12h14m-6-6 6 6-6 6"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

// Next.js useSearchParams() requires Suspense boundary
export default function ProductListingPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ProductListingContent />
    </Suspense>
  );
}