"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { productApi, unwrapData } from "@/app/lib/api";
import { useSession } from "@/app/lib/auth-client";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const listingId = searchParams.get("listingId");
  const quantityParam = Number(searchParams.get("quantity") || 1);

  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  // লগইন না থাকলে /login-এ
  useEffect(() => {
    if (!isPending && !user) {
      toast.info("Please log in to continue checkout");
      router.replace("/login");
    }
  }, [isPending, user, router]);

  // প্রোফাইল থেকে ফর্ম প্রিফিল
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
        address: prev.address || user.address || "",
      }));
    }
  }, [user]);

  // প্রোডাক্ট লোড
  useEffect(() => {
    if (!listingId) {
      router.replace("/products");
      return;
    }
    let active = true;
    (async () => {
      try {
        const res = await productApi.getById(listingId);
        if (active) setProduct(unwrapData(res));
      } catch {
        toast.error("Product not found");
        router.replace("/products");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [listingId, router]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const availableQty = product
    ? typeof product.quantity === "number"
      ? product.quantity
      : product.status === "sold"
      ? 0
      : 1
    : 0;

  const buyQty = useMemo(() => {
    const q = Math.floor(quantityParam || 1);
    if (availableQty <= 0) return 0;
    return Math.max(1, Math.min(availableQty, q));
  }, [quantityParam, availableQty]);

  const unitPrice = Number(product?.price || 0);
  const total = unitPrice * (buyQty || 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error("Please fill in all checkout fields");
      return;
    }
    if (buyQty < 1) {
      toast.error("This item is out of stock");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId,
          quantity: buyQty,
          customer: form,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Checkout failed");
      }
      // Stripe-এর হোস্টেড চেকআউট পেজে রিডাইরেক্ট
      window.location.href = data.url;
    } catch (err) {
      toast.error(err.message || "Could not start checkout");
      setSubmitting(false);
    }
  };

  if (loading || isPending) {
    return (
      <main className="w-full bg-slate-50/60 py-10">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="h-[420px] animate-pulse rounded-3xl bg-white lg:col-span-7" />
            <div className="h-[420px] animate-pulse rounded-3xl bg-white lg:col-span-5" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) return null;

  const image = product.image || product.imageUrl || "/banner.png";
  const title = product.title || product.name || "Untitled Product";
  const isSold = availableQty <= 0 || (product.status || "").toLowerCase() === "sold";
  const isOwnListing = user && String(product.sellerId) === String(user.id);

  return (
    <main className="w-full bg-slate-50/60 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href={`/products/${product._id}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#157a47] hover:underline"
          >
            ← Back to Product Details
          </Link>
        </div>

        <h1 className="text-2xl font-black text-[#0b132b] sm:text-3xl">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Enter your delivery details and confirm your order.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Customer Form */}
          <form
            onSubmit={handleCheckout}
            className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <h2 className="text-base font-extrabold text-[#0b132b]">
              Delivery Information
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
                placeholder="Your full name"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+880 1234 567890"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-800">
                Delivery Address
              </label>
              <textarea
                name="address"
                rows={3}
                value={form.address}
                onChange={handleChange}
                placeholder="House, Road, City, Postal Code"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || isSold || isOwnListing}
              className="w-full rounded-xl bg-[#157a47] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#11633a] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSold
                ? "Out of Stock"
                : isOwnListing
                ? "You cannot buy your own listing"
                : submitting
                ? "Redirecting to Stripe..."
                : `Proceed to Checkout ($${total.toFixed(2)})`}
            </button>
            <p className="text-center text-xs text-slate-500">
              You will be securely redirected to Stripe to complete payment.
            </p>
          </form>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-base font-extrabold text-[#0b132b]">
                Order Summary
              </h2>

              <div className="mt-5 flex gap-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200">
                  <Image src={image} alt={title} fill unoptimized className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase text-[#157a47]">
                    {product.category || "General"}
                  </p>
                  <p className="mt-1 line-clamp-2 text-base font-extrabold text-[#0b132b]">
                    {title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Unit Price: ${unitPrice.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Quantity</span>
                  <span className="font-bold text-slate-900">{buyQty}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-bold text-slate-900">Free</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="text-sm font-bold uppercase text-slate-500">
                  Total Cost
                </span>
                <span className="text-2xl font-black text-[#157a47]">
                  ${total.toFixed(2)}
                </span>
              </div>

              {isSold && (
                <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                  This item is out of stock.
                </p>
              )}
              {isOwnListing && !isSold && (
                <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700">
                  You cannot purchase your own listing.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="w-full bg-slate-50/60 py-10">
          <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
            <div className="h-[420px] animate-pulse rounded-3xl bg-white" />
          </div>
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}