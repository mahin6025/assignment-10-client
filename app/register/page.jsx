"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp, signIn } from "@/app/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    image: "",
  });
  const [role, setRole] = useState("buyer");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      toast.error("Please fill in name, email, and password");
      return;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        image: form.image.trim() || undefined,
        role,
      });

      if (error) {
        toast.error(error.message || "Could not create account");
        return;
      }

      const assignedRole = data?.user?.role || role;

      // Seller: admin approval ছাড়া লগইন হবে না
      if (assignedRole === "seller") {
        toast.success(
          "Seller account created! Please wait for admin approval before logging in."
        );
        router.push("/login");
        return;
      }

      // Buyer: সাথে সাথে লগইন
      const { error: signInError } = await signIn.email({
        email: form.email.trim(),
        password: form.password,
      });

      if (signInError) {
        toast.error(
          "Account created, but auto login failed. Please log in manually."
        );
        router.push("/login");
        return;
      }

      toast.success("Buyer account created! Start exploring products.");
      router.push("/products");
      router.refresh();
    } catch {
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-white py-8 sm:py-10">
      {/* Central Container: 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">

        {/* Top Centered Brand Logo */}
        <div className="mb-8 flex items-center justify-center sm:mb-10">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="ShopSphere Logo"
              width={64}
              height={64}
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
              priority
            />
            <span className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
              <span className="text-[#0b132b]">Shop</span>
              <span className="text-[#157a47]">Sphere</span>
            </span>
          </Link>
        </div>

        {/* Main Register Grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">

          {/* Left Side: Promo Text + rg.png Illustration */}
          <div className="flex flex-col items-center px-2 text-center lg:col-span-6 lg:items-start lg:px-4 lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#e3f3e5] px-4 py-1.5 text-xs font-semibold text-[#157a47] sm:text-sm">
              <svg
                className="h-4 w-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 12a8 8 0 0 1 13.66-5.66L20 8.68M20 4v4.68h-4.68M20 12a8 8 0 0 1-13.66 5.66L4 15.32M4 20v-4.68h4.68"
                />
              </svg>
              <span>Buy • Sell • Reuse</span>
            </div>

            {/* Heading */}
            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]">
              <span className="text-[#0b132b]">Join </span>
              <span className="text-[#157a47]">ShopSphere!</span>
            </h1>

            {/* Subtext */}
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-700 sm:text-base lg:text-lg">
              Be a part of a smarter marketplace where good things find new owners.
            </p>

            {/* Curved Green Underline */}
            <svg
              className="mt-2 h-3 w-44 text-[#157a47] sm:w-56"
              viewBox="0 0 220 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 9C55 3 145 2 217 6"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Left Illustration from public/rg.png */}
            <div className="mt-4 flex w-full items-center justify-center lg:justify-start">
              <Image
                src="/rg.png"
                alt="Join ShopSphere Illustration"
                width={520}
                height={420}
                className="h-auto w-full max-w-[380px] object-contain sm:max-w-[440px] lg:max-w-[480px]"
                priority
              />
            </div>
          </div>

          {/* Right Side: Create Account Card */}
          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.04)] sm:p-8 lg:p-10">
              <div className="text-center">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0b132b] sm:text-3xl">
                  Create Your Account
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
                  Start your journey with{" "}
                  <span className="font-bold text-[#157a47]">ShopSphere</span> today!
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Full Name */}
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-600">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-3.6 0-7.5 1.8-7.5 5.25V21h15v-1.5c0-3.45-3.9-5.25-7.5-5.25Z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
                  />
                </div>

                {/* Email Address */}
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-600">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-600">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                    </svg>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Password"
                    minLength={6}
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-500 hover:text-slate-800"
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0 1 12 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 0 1 4.362-5.352M9.88 9.88a3 3 0 1 0 4.24 4.24M3 3l18 18" />
                      </svg>
                    )}
                  </button>
                </div>

                {/* Profile Image URL */}
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-600">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.828 10.172a4 4 0 0 1 0 5.656l-3 3a4 4 0 0 1-5.656-5.656l1.5-1.5m6.828-3.828a4 4 0 0 1 5.656 5.656l-1.5 1.5m-5.656-1.5a4 4 0 0 1 0-5.656l3-3a4 4 0 0 1 5.656 5.656l-1.5 1.5"
                      />
                    </svg>
                  </span>
                  <input
                    type="url"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="Profile Image URL"
                    className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
                  />
                </div>

                {/* Select Your Role */}
                <div className="pt-1">
                  <label className="block text-sm font-bold text-slate-800">
                    Select Your Role
                  </label>

                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {/* Buy Option */}
                    <button
                      type="button"
                      onClick={() => setRole("buyer")}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                        role === "buyer"
                          ? "border-[#157a47] bg-[#f2faf3]"
                          : "border-slate-300 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          role === "buyer"
                            ? "border-[#157a47]"
                            : "border-slate-400"
                        }`}
                      >
                        {role === "buyer" && (
                          <span className="h-2.5 w-2.5 rounded-full bg-[#157a47]" />
                        )}
                      </span>

                      <span className="flex flex-1 flex-col items-center justify-center gap-0.5">
                        <svg
                          className={`h-5 w-5 ${
                            role === "buyer" ? "text-[#157a47]" : "text-slate-600"
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0zm-8 2a2 2 0 1 0-4 0 2 2 0 0 0 4 0z"
                          />
                        </svg>
                        <span
                          className={`text-xs font-bold ${
                            role === "buyer" ? "text-[#157a47]" : "text-slate-800"
                          }`}
                        >
                          Buy
                        </span>
                      </span>
                    </button>

                    {/* Sell Option */}
                    <button
                      type="button"
                      onClick={() => setRole("seller")}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
                        role === "seller"
                          ? "border-[#157a47] bg-[#f2faf3]"
                          : "border-slate-300 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          role === "seller"
                            ? "border-[#157a47]"
                            : "border-slate-400"
                        }`}
                      >
                        {role === "seller" && (
                          <span className="h-2.5 w-2.5 rounded-full bg-[#157a47]" />
                        )}
                      </span>

                      <span className="flex flex-1 flex-col items-center justify-center gap-0.5">
                        <svg
                          className={`h-5 w-5 ${
                            role === "seller" ? "text-[#157a47]" : "text-slate-600"
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7 7h10l2 10H5L7 7zm3-2a2 2 0 1 1 4 0"
                          />
                        </svg>
                        <span
                          className={`text-xs font-bold ${
                            role === "seller" ? "text-[#157a47]" : "text-slate-800"
                          }`}
                        >
                          Sell
                        </span>
                      </span>
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#157a47] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#11633a] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
                >
                  <span>{loading ? "Creating Account..." : "Create Account"}</span>
                  {!loading && (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-6-6 6 6-6 6"
                      />
                    </svg>
                  )}
                </button>
              </form>

              {/* Bottom Login Link */}
              <p className="mt-5 text-center text-sm text-slate-700">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#157a47] hover:underline"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}