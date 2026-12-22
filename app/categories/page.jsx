"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const CATEGORY_META = [
  {
    name: "Electronics",
    description: "Phones, laptops, headphones, cameras and smart gadgets.",
    accent: "from-emerald-500/15 to-teal-500/10",
    badgeColor: "bg-emerald-100 text-emerald-800",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
      </svg>
    ),
  },
  {
    name: "Fashion",
    description: "Clothing, sneakers, jackets and everyday style essentials.",
    accent: "from-rose-500/15 to-orange-500/10",
    badgeColor: "bg-rose-100 text-rose-800",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3a4 4 0 0 0 8 0z" />
      </svg>
    ),
  },
  {
    name: "Home & Living",
    description: "Furniture, decor, books, plants and cozy home upgrades.",
    accent: "from-amber-500/15 to-yellow-500/10",
    badgeColor: "bg-amber-100 text-amber-800",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5 9.5V21h14V9.5M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    name: "Accessories",
    description: "Bags, watches, wallets, belts and must-have add-ons.",
    accent: "from-sky-500/15 to-indigo-500/10",
    badgeColor: "bg-sky-100 text-sky-800",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10l2 10H5L7 7zm3-2a2 2 0 1 1 4 0" />
      </svg>
    ),
  },
];

export default function CategoriesPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        const res = await fetch(`${API_URL}/products`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (active && Array.isArray(data)) {
          setProducts(data);
        }
      } catch {
        // API বন্ধ থাকলেও ক্যাটাগরি কার্ডগুলো দেখাবে
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  // প্রতিটি ক্যাটাগরির প্রোডাক্ট ফিল্টার ও কাউন্ট
  const categoryStats = useMemo(() => {
    const map = {};

    for (const meta of CATEGORY_META) {
      const matched = products.filter(
        (item) =>
          (item.category || "").trim().toLowerCase() ===
          meta.name.toLowerCase()
      );

      map[meta.name] = {
        count: matched.length,
        previewImage: matched[0]?.image || matched[0]?.imageUrl || null,
      };
    }

    return map;
  }, [products]);

  return (
    <main className="w-full bg-slate-50/60 py-10 sm:py-14">
      {/* Central Container: Same 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f3e5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#157a47]">
            Browse Categories
          </span>

          <h1 className="mt-3 text-3xl font-black tracking-tight text-[#0b132b] sm:text-4xl lg:text-5xl">
            Explore <span className="text-[#157a47]">Categories</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Choose a category below to discover pre-owned items listed by sellers.
          </p>
        </div>

        {/* Categories Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_META.map((cat) => {
            const stats = categoryStats[cat.name] || { count: 0, previewImage: null };
            const targetHref = `/products?category=${encodeURIComponent(cat.name)}`;

            return (
              <Link
                key={cat.name}
                href={targetHref}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#157a47]/50 hover:shadow-lg"
              >
                {/* Top Preview / Image Area */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  {stats.previewImage ? (
                    <Image
                      src={stats.previewImage}
                      alt={cat.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${cat.accent}`}
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#157a47] shadow-sm">
                        {cat.icon}
                      </div>
                    </div>
                  )}

                  {/* Item Count Badge */}
                  <span className="absolute right-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    {stats.count} {stats.count === 1 ? "item" : "items"}
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#eaf5eb] text-[#157a47] transition-colors group-hover:bg-[#157a47] group-hover:text-white`}
                    >
                      {cat.icon}
                    </span>

                    <h2 className="text-lg font-extrabold text-[#0b132b] group-hover:text-[#157a47]">
                      {cat.name}
                    </h2>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>

                  {/* CTA */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-sm font-bold text-[#157a47]">
                      View Listings
                    </span>

                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf5eb] text-[#157a47] transition-all group-hover:bg-[#157a47] group-hover:text-white">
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
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:border-[#157a47] hover:text-[#157a47]"
          >
            View All Products
          </Link>
        </div>
      </div>
    </main>
  );
}