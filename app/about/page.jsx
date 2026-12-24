import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About Us | ShopSphere",
  description:
    "Learn more about ShopSphere — a smarter, greener marketplace for buying and selling pre-owned items in your community.",
};

const stats = [
  { value: "10K+", label: "Pre-loved items rehomed" },
  { value: "4", label: "Core marketplace categories" },
  { value: "100%", label: "Community-focused platform" },
  { value: "24/7", label: "AI Assistant support" },
];

const steps = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Sign up in seconds as a Buyer or a Seller. Your profile keeps track of your journey on ShopSphere.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "List Your Item Easily",
    description:
      "Add a clear photo, title, price, category, condition, and seller location so buyers know exactly what they are getting.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Browse & Compare Smartly",
    description:
      "Explore categories like Electronics, Fashion, Home & Living, and Accessories with instant search and condition badges.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Reuse & Make an Impact",
    description:
      "Give quality items a second home, save money, reduce waste, and connect with people in your local community.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12a8 8 0 0 1 13.66-5.66L20 8.68M20 4v4.68h-4.68M20 12a8 8 0 0 1-13.66 5.66L4 15.32M4 20v-4.68h4.68" />
      </svg>
    ),
  },
];

const values = [
  {
    title: "Trust & Transparency",
    description:
      "Every listing highlights condition, category, price, and seller location upfront—no hidden surprises.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Sustainable Living",
    description:
      "Buying pre-owned items extends product lifecycles and keeps useful goods out of landfills.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16 2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: "Community First",
    description:
      "ShopSphere connects local buyers and sellers directly so good things find new owners nearby.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm6 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
      </svg>
    ),
  },
  {
    title: "Simple & Fast Experience",
    description:
      "Clean navigation, smart category filtering, and a helpful AI chatbot make buying and selling effortless.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const categories = [
  { name: "Electronics", href: "/products?category=Electronics", desc: "Gadgets, laptops, phones & audio" },
  { name: "Fashion", href: "/products?category=Fashion", desc: "Clothing, sneakers & apparel" },
  { name: "Home & Living", href: "/products?category=Home%20%26%20Living", desc: "Books, decor, plants & furniture" },
  { name: "Accessories", href: "/products?category=Accessories", desc: "Bags, watches & everyday essentials" },
];

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f3faf4] via-white to-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            
            {/* Left Text */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#dff1e2] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#157a47] sm:text-sm">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 12a8 8 0 0 1 13.66-5.66L20 8.68M20 4v4.68h-4.68M20 12a8 8 0 0 1-13.66 5.66L4 15.32M4 20v-4.68h4.68" />
                </svg>
                About ShopSphere
              </span>

              <h1 className="mt-4 text-3xl font-black leading-[1.1] tracking-tight text-[#0b132b] sm:text-5xl lg:text-[56px]">
                A Smarter Marketplace for{" "}
                <span className="text-[#157a47]">Pre-Loved Goods</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                ShopSphere was built with a simple belief: great items deserve more than one home. We connect local buyers and sellers so people can discover affordable quality products while giving pre-owned items a fresh start.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#157a47] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#11633a] sm:text-base"
                >
                  Explore Listings
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </Link>

                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-800 bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-slate-50 sm:text-base"
                >
                  Owner Dashboard
                </Link>
              </div>
            </div>

            {/* Right Illustration Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#f4fbf5] p-6 shadow-[0_8px_30px_rgba(21,122,71,0.08)] sm:p-8">
                <div className="flex items-center justify-between">
                  <Image
                    src="/logo.png"
                    alt="ShopSphere Logo"
                    width={56}
                    height={56}
                    className="h-14 w-14 object-contain"
                  />
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#157a47] shadow-sm">
                    Buy • Sell • Reuse
                  </span>
                </div>

                <div className="mt-6 flex justify-center">
                  <Image
                    src="/banner.png"
                    alt="ShopSphere Pre-loved items"
                    width={460}
                    height={280}
                    className="h-auto w-full max-w-md rounded-2xl object-contain"
                    priority
                  />
                </div>

                <p className="mt-4 text-center text-xs font-medium text-slate-600 sm:text-sm">
                  From electronics and fashion to home essentials—every item gets a second chance.
                </p>
              </div>
            </div>

          </div>

          {/* Stats Bar */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-4 sm:gap-6">
            {stats.map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-2xl font-black text-[#157a47] sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Our Story & Mission - VERY LIGHT GREEN BACKGROUND */}
      <section className="border-y border-[#DCEFE2] bg-[#F3FAF5] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#157a47]">
                Our Story
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0b132b] sm:text-3xl lg:text-4xl">
                Why We Built ShopSphere
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                Every year, millions of useful products—phones, laptops, books, clothes, and accessories—sit unused in drawers or get thrown away simply because their first owner no longer needs them. At the same time, someone nearby is looking for that exact item at a fair price.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                ShopSphere bridges that gap. Whether you are clearing out space or hunting for a bargain, our platform makes listing, discovering, and rehoming pre-owned goods simple, transparent, and trustworthy.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DCEFE2] bg-white p-6 shadow-[0_2px_12px_rgba(21,122,71,0.04)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0b132b]">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Make second-hand buying and selling effortless, safe, and rewarding for every community member.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DCEFE2] bg-white p-6 shadow-[0_2px_12px_rgba(21,122,71,0.04)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0b132b]">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  A future where reusing quality products is the first choice for smart shoppers everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How We Work */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#157a47]">
              How ShopSphere Works
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0b132b] sm:text-3xl lg:text-4xl">
              Simple Steps from Listing to Reuse
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              We designed ShopSphere so anyone can start selling or buying in just a few clicks.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-[#157a47]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
                    {item.icon}
                  </span>
                  <span className="text-2xl font-black text-slate-200">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-[#0b132b]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us - VERY LIGHT GREEN BACKGROUND */}
      <section className="border-y border-[#DCEFE2] bg-[#F3FAF5] py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-[#157a47]">
              What Makes Us Different
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0b132b] sm:text-3xl lg:text-4xl">
              Built for Trust, Value &amp; Community
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-[#DCEFE2] bg-white p-6 shadow-[0_2px_12px_rgba(21,122,71,0.04)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47]">
                  {val.icon}
                </div>
                <h3 className="mt-4 text-base font-extrabold text-[#0b132b] sm:text-lg">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What You Can Explore (4 Categories) */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#157a47]">
                Marketplace Highlights
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-[#0b132b] sm:text-3xl">
                What You Can Explore on ShopSphere
              </h2>
            </div>
            <Link
              href="/categories"
              className="w-fit text-sm font-bold text-[#157a47] hover:underline"
            >
              Browse all categories →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#157a47] hover:bg-[#f7fcf8]"
              >
                <h3 className="text-lg font-extrabold text-[#0b132b] group-hover:text-[#157a47]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{cat.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#157a47]">
                  View listings
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner */}
      <section className="pb-16">
        <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0b132b] px-6 py-12 text-center sm:px-12 sm:py-14">
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                Ready to Buy Smart or Sell Better?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Join ShopSphere today and turn unused items into value for someone else.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/products"
                  className="rounded-xl bg-[#157a47] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#11633a] sm:text-base"
                >
                  Explore Listings
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}