"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/app/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter your email and password");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await signIn.email({
        email: email.trim(),
        password,
      });

      if (error) {
        // Pending / rejected seller হলে Backend hook থেকে মেসেজ আসবে
        toast.error(error.message || "Invalid email or password");
        return;
      }

      const role = data?.user?.role || "buyer";

      toast.success("Logged in successfully!");

      if (role === "admin" || role === "seller") {
        router.push("/dashboard");
      } else {
        router.push("/products");
      }
      router.refresh();
    } catch {
      toast.error("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-white py-8 sm:py-10">
      {/* Central Container: 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">

        {/* Top Centered Brand Logo - Bigger */}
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

        {/* Main Login Card */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.04)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left Side: Welcome + Illustration */}
            <div className="flex flex-col items-center justify-center border-b border-slate-200 px-6 py-10 text-center sm:px-10 sm:py-12 lg:border-b-0 lg:border-r lg:px-12 lg:py-14">
              <h1 className="text-4xl font-black tracking-tight text-[#0b132b] sm:text-5xl lg:text-[54px]">
                Welcome <span className="text-[#157a47]">Back!</span>
              </h1>

              {/* Curved Green Underline */}
              <svg
                className="mt-1 h-3 w-44 text-[#157a47] sm:w-56"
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

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-700 sm:text-base">
                Sign in to continue your journey with{" "}
                <span className="font-bold text-[#157a47]">ShopSphere</span>.
              </p>

              {/* Bag Illustration from public/logo.png */}
              <div className="relative mt-8 flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="ShopSphere Bag"
                  width={200}
                  height={200}
                  className="h-40 w-40 object-contain drop-shadow-sm sm:h-48 sm:w-48"
                  priority
                />
              </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0b132b] sm:text-4xl lg:text-[42px]">
                Login
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Enter your details to access your account
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                {/* Email Address */}
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-600">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-12 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20"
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

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#157a47] px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-[#11633a] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{loading ? "Logging in..." : "Login"}</span>
                  {!loading && (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                  )}
                </button>
              </form>

              {/* OR Divider */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200" />
                <span className="text-xs font-semibold text-slate-500">OR</span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>

              {/* Create Account Link */}
              <p className="text-center text-sm text-slate-700 sm:text-base">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-bold text-[#157a47] hover:underline"
                >
                  Create an Account
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}