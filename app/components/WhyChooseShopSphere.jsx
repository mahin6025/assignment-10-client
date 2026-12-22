import Link from "next/link";

const reasons = [
  {
    title: "Transparent & Verified Listings",
    description:
      "Every product clearly displays its condition badge, category, price, and seller location upfront—so you always know exactly what you're getting with zero surprises.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    tag: "100% Clarity",
  },
  {
    title: "Smart & Fast Category Filtering",
    description:
      "Find exactly what you need in seconds across curated categories—Electronics, Fashion, Home & Living, and Accessories—with instant search and condition filters.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"
        />
      </svg>
    ),
    tag: "Smart Discovery",
  },
  {
    title: "Direct Community Connection",
    description:
      "Connect directly with local buyers and sellers in your area. No middlemen, no complicated processes—just real people finding great deals nearby.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm6 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"
        />
      </svg>
    ),
    tag: "Local First",
  },
  {
    title: "Sustainable & Budget-Friendly",
    description:
      "Give pre-loved items a second life. Save money on quality products while reducing waste and contributing to a greener circular economy.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12a8 8 0 0 1 13.66-5.66L20 8.68M20 4v4.68h-4.68M20 12a8 8 0 0 1-13.66 5.66L4 15.32M4 20v-4.68h4.68"
        />
      </svg>
    ),
    tag: "Eco & Affordable",
  },
  {
    title: "Secure & Modern Authentication",
    description:
      "Sign up and log in effortlessly with secure email/password authentication or one-click GitHub OAuth, keeping your account and listings protected.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 15v2m-6 4h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2zm10-10V7a4 4 0 0 0-8 0v4h8z"
        />
      </svg>
    ),
    tag: "Protected Account",
  },
  {
    title: "24/7 AI Shopping Assistant",
    description:
      "Have a question while browsing? Our built-in smart chatbot is always ready to guide you through products, policies, and seller details anytime.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 0 1-4-.84L3 21l1.36-4.08A7.88 7.88 0 0 1 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    tag: "Always Online",
  },
];

export default function WhyChooseShopSphere() {
  return (
    // Very Light / Soft Cream Background
    <section className="w-full bg-[#FDFBF7] py-14 sm:py-16">
      {/* Central Container: Same 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f3e5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#157a47] sm:text-sm">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            The ShopSphere Advantage
          </span>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0b132b] sm:text-4xl lg:text-5xl">
            Why Choose{" "}
            <span className="text-[#157a47]">ShopSphere?</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            We combine the warmth of a local community marketplace with modern technology—making it simpler, safer, and more rewarding to buy and sell pre-owned goods.
          </p>
        </div>

        {/* 6 Reasons Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F0EAE0] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-[#157a47]/50 hover:shadow-md sm:p-7"
            >
              <div>
                {/* Top Row: Icon + Tag */}
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf5eb] text-[#157a47] transition-colors duration-200 group-hover:bg-[#157a47] group-hover:text-white">
                    {item.icon}
                  </span>

                  <span className="rounded-full border border-[#F0EAE0] bg-[#FDFBF7] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#157a47]">
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-lg font-extrabold text-[#0b132b] sm:text-xl">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              {/* Bottom accent line on hover */}
              <div className="mt-6 h-1 w-12 rounded-full bg-[#157a47]/30 transition-all duration-300 group-hover:w-full group-hover:bg-[#157a47]" />
            </div>
          ))}
        </div>

        {/* Bottom Callout Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#F0EAE0] bg-white px-6 py-8 text-center shadow-sm sm:px-10 md:flex-row md:text-left">
          <div className="max-w-2xl">
            <h3 className="text-xl font-black text-[#0b132b] sm:text-2xl">
              Ready to experience a smarter way to buy and sell?
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Join thousands of community members turning unused items into value today.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-[#157a47] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#11633a]"
            >
              Browse Listings
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-[#FDFBF7] px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-[#157a47] hover:text-[#157a47]"
            >
              Join Free
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}