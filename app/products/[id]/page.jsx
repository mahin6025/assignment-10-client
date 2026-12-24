"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { productApi, reviewApi, unwrapData, unwrapList } from "@/app/lib/api";
import { useSession } from "@/app/lib/auth-client";
import StatusBadge from "@/app/components/dashboard/StatusBadge";

function getConditionStyle(condition = "") {
  const value = condition.toLowerCase();
  if (value.includes("new") && !value.includes("like")) return "bg-emerald-600 text-white";
  if (value.includes("like new") || value.includes("refurbished")) return "bg-teal-600 text-white";
  if (value.includes("used") || value.includes("good") || value.includes("fair")) return "bg-amber-500 text-white";
  return "bg-slate-800 text-white";
}

function LoadingSkeleton() {
  return (
    <main className="w-full bg-slate-50/60 py-10">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="h-[380px] animate-pulse rounded-3xl bg-white" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded-lg bg-white" />
            <div className="h-6 w-1/3 animate-pulse rounded-lg bg-white" />
            <div className="h-32 animate-pulse rounded-2xl bg-white" />
            <div className="h-14 w-full animate-pulse rounded-xl bg-white" />
          </div>
        </div>
      </div>
    </main>
  );
}

function ProductDetailsContent() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [buyQty, setBuyQty] = useState(1);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [pRes, rRes] = await Promise.allSettled([
          productApi.getById(id),
          reviewApi.byListing(id),
        ]);

        if (!active) return;

        if (pRes.status === "fulfilled") {
          const p = unwrapData(pRes.value);
          setProduct(p);

          const avail =
            typeof p.quantity === "number"
              ? p.quantity
              : p.status === "sold"
              ? 0
              : 1;
          setBuyQty(avail > 0 ? 1 : 0);
        } else {
          toast.error("Product not found");
          router.replace("/products");
        }

        if (rRes.status === "fulfilled") {
          setReviews(unwrapList(rRes.value));
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [id, router]);

  // ✅ Purchase ক্লিক করলে শুধু Buyer-ই Checkout-এ যেতে পারবে
  const handlePurchase = () => {
    if (!product) return;

    if (!user) {
      toast.info("Please log in to purchase this item.");
      router.push("/login");
      return;
    }

    const userRole = (user.role || "buyer").toLowerCase();
    if (userRole !== "buyer") {
      toast.error(
        "Only buyer accounts can purchase items. Sellers and admins cannot buy."
      );
      return;
    }

    const status = (product.status || "approved").toLowerCase();
    const availableQty =
      typeof product.quantity === "number"
        ? product.quantity
        : status === "sold"
        ? 0
        : 1;

    if (status === "sold" || availableQty <= 0) {
      toast.error("This item is out of stock.");
      return;
    }

    if (!["approved", "active"].includes(status)) {
      toast.error("This listing is not available for purchase yet.");
      return;
    }

    if (buyQty < 1 || buyQty > availableQty) {
      toast.error(`Please choose a quantity between 1 and ${availableQty}`);
      return;
    }

    const requesterId = String(user.id || "");
    if (product.sellerId && String(product.sellerId) === requesterId) {
      toast.error("You cannot purchase your own listing.");
      return;
    }

    router.push(`/checkout?listingId=${product._id}&quantity=${buyQty}`);
  };

  if (loading) return <LoadingSkeleton />;
  if (!product) return null;

  const title = product.title || product.name || "Untitled Product";
  const description = product.description || "No description provided.";
  const unitPrice = Number(product.price || 0);
  const price = product.price !== undefined ? `$${unitPrice.toFixed(2)}` : "N/A";
  const category = product.category || "General";
  const condition = product.condition || "Used";
  const location = product.location || "Location not specified";
  const image = product.image || product.imageUrl || "/banner.png";
  const status = (product.status || "approved").toLowerCase();
  const availableQty =
    typeof product.quantity === "number"
      ? product.quantity
      : status === "sold"
      ? 0
      : 1;
  const isSold = status === "sold" || availableQty <= 0;

  // ✅ Role Check
  const userRole = (user?.role || "buyer").toLowerCase();
  const isNotBuyer = Boolean(user) && userRole !== "buyer"; // Seller বা Admin হলে true
  const isPurchasable =
    ["approved", "active"].includes(status) && !isSold && !isNotBuyer;

  return (
    <main className="w-full bg-slate-50/60 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#157a47] hover:underline"
          >
            ← Back to Product Listing
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <Image
                src={image}
                alt={title}
                fill
                unoptimized
                loading="eager"
                className="object-cover"
              />
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${getConditionStyle(
                  condition
                )}`}
              >
                {condition}
              </span>
              {product.featured && (
                <span className="absolute right-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm">
                  ★ Featured
                </span>
              )}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#eaf5eb] px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-[#157a47]">
                  {category}
                </span>
                <StatusBadge status={isSold ? "sold" : status} />
                <span className="text-xs font-medium text-slate-500">
                  Views: {product.views || 0}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-black text-[#0b132b] sm:text-3xl">
                {title}
              </h1>

              <p className="mt-3 text-3xl font-black text-[#157a47] sm:text-4xl">
                {price}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <svg className="h-4 w-4 text-[#157a47]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span className="font-semibold">{location}</span>
                </span>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isSold
                      ? "bg-red-100 text-red-700"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {isSold ? "Out of Stock" : `In Stock: ${availableQty}`}
                </span>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                  Description
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-base">
                  {description}
                </p>
              </div>

              {/* Seller Info */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Listed By Seller
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  <p className="text-base font-extrabold text-[#0b132b]">
                    {product.sellerName || "ShopSphere Seller"}
                  </p>
                  {product.sellerEmail && (
                    <p className="text-sm text-slate-600">
                      📧 {product.sellerEmail}
                    </p>
                  )}
                </div>
              </div>

              {/* Quantity Selector + Total (শুধু Buyer-দের দেখাবে) */}
              {isPurchasable && (
                <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-bold text-slate-800">
                      Quantity:
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={availableQty}
                      value={buyQty}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setBuyQty(
                          Math.max(1, Math.min(availableQty, val || 1))
                        );
                      }}
                      className="w-20 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold outline-none focus:border-[#157a47]"
                    />
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      Total
                    </p>
                    <p className="text-xl font-black text-[#0b132b]">
                      ${(unitPrice * (buyQty || 1)).toFixed(2)}
                    </p>
                  </div>
                </div>
              )}

              {/* Purchase Button */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handlePurchase}
                  disabled={!isPurchasable}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold text-white shadow-sm transition ${
                    !isPurchasable
                      ? "cursor-not-allowed bg-slate-400"
                      : "bg-[#157a47] hover:bg-[#11633a] disabled:opacity-60"
                  }`}
                >
                  {isSold ? (
                    "Sold Out"
                  ) : isNotBuyer ? (
                    "Only Buyers Can Purchase"
                  ) : !["approved", "active"].includes(status) ? (
                    "Not Available"
                  ) : (
                    <>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm-8 2a2 2 0 1 0-4 0 2 2 0 0 0 4 0z" />
                      </svg>
                      Purchase {buyQty > 1 ? `(${buyQty})` : ""}
                    </>
                  )}
                </button>

                {isNotBuyer && (
                  <p className="mt-2 text-center text-xs font-semibold text-amber-600">
                    Only Buyer accounts can purchase items. You are logged in as{" "}
                    {userRole}.
                  </p>
                )}

                {!user && (
                  <p className="mt-2 text-center text-xs text-slate-500">
                    You will be asked to log in to complete your purchase.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-black text-[#0b132b]">
            Customer Reviews ({reviews.length})
          </h2>

          {reviews.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">
              No reviews yet for this product.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {reviews.map((r) => (
                <div key={r._id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-[#0b132b]">
                      {r.buyerName || "Buyer"}
                    </p>
                    <span className="text-amber-400">
                      {"★".repeat(r.rating || 0)}
                      <span className="text-slate-200">
                        {"★".repeat(5 - (r.rating || 0))}
                      </span>
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <ProductDetailsContent />
    </Suspense>
  );
}