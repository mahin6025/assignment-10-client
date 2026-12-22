"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all the fields before submitting.");
      return;
    }

    if (form.message.trim().length < 10) {
      toast.error("Please write a bit more detail (at least 10 characters).");
      return;
    }

    setLoading(true);

    try {
      // এখানে চাইলে পরে Express Backend API-তে POST করা যাবে
      await new Promise((resolve) => setTimeout(resolve, 600));

      toast.success("Message sent successfully! We'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-slate-50/60 py-10 sm:py-16">
      {/* Central Container: 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        
        {/* Top Punchline Section */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#dff1e2] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#157a47] sm:text-sm">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 0 1-4-.84L3 21l1.36-4.08A7.88 7.88 0 0 1 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            We&apos;d Love to Hear From You
          </span>

          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0b132b] sm:text-5xl lg:text-[54px]">
            Good Things Start With a{" "}
            <span className="text-[#157a47]">Conversation.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            Have a question about a listing, need help with your seller account, or just want to share an idea? Drop us a message below—we&apos;re all ears!
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.04)] sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 1. Name Field */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-slate-800"
              >
                Your Name
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500">
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.25c-3.6 0-7.5 1.8-7.5 5.25V21h15v-1.5c0-3.45-3.9-5.25-7.5-5.25Z" />
                  </svg>
                </span>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Mahin Ahmed"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20 sm:text-base"
                />
              </div>
            </div>

            {/* 2. Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-slate-800"
              >
                Email Address
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-500">
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20 sm:text-base"
                />
              </div>
            </div>

            {/* 3. Description Box */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-bold text-slate-800"
              >
                How Can We Help You?
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-4 text-slate-500">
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
                      d="M7 8h10M7 12h6m-7 8l2.5-2.5H19a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9.5A2.5 2.5 0 0 0 5.5 18H7z"
                    />
                  </svg>
                </span>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what's on your mind—questions, feedback, or product inquiries..."
                  required
                  className="w-full resize-y rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#157a47] focus:ring-2 focus:ring-[#157a47]/20 sm:text-base"
                />
              </div>
            </div>

            {/* 4. Submit Button (At the very bottom) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#157a47] px-6 py-4 text-base font-bold text-white shadow-sm transition hover:bg-[#11633a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loading ? "Sending Message..." : "Submit Message"}</span>
                {!loading && (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.4}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Quick Support Strip */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500">Email Us</p>
              <p className="truncate text-sm font-bold text-slate-900">
                support@shopsphere.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500">Call Us</p>
              <p className="truncate text-sm font-bold text-slate-900">
                +880 1234 567890
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-500">Based In</p>
              <p className="truncate text-sm font-bold text-slate-900">
                Dhaka, Bangladesh
              </p>
            </div>
          </div>
        </div>

        {/* Tiny Footer Note */}
        <p className="mt-8 text-center text-xs text-slate-500">
          Need instant answers? Try our{" "}
          <Link href="/" className="font-bold text-[#157a47] hover:underline">
            ShopSphere AI Chatbot
          </Link>{" "}
          at the bottom-right corner!
        </p>
      </div>
    </main>
  );
}