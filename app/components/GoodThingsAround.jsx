import Link from "next/link";

const highlights = [
  { value: "4.9/5", label: "Average Community Rating" },
  { value: "10K+", label: "Happy Buyers & Sellers" },
  { value: "98%", label: "Positive Handover Experiences" },
  { value: "24/7", label: "AI & Community Support" },
];

const testimonials = [
  {
    name: "Nusrat Jahan",
    role: "Buyer",
    location: "Dhaka, Bangladesh",
    initials: "NJ",
    rating: 5,
    quote:
      "ShopSphere's biggest strength is transparency. Every listing clearly shows the item's condition and seller location upfront—no surprises, just a trustworthy experience!",
  },
  {
    name: "Tanvir Hasan",
    role: "Seller",
    location: "Chattogram, Bangladesh",
    initials: "TH",
    rating: 5,
    quote:
      "My pre-owned laptop and headphones found new homes within two days. Listing is effortless, and reaching local buyers directly makes a huge difference!",
  },
  {
    name: "Sadia Rahman",
    role: "Buyer",
    location: "Sylhet, Bangladesh",
    initials: "SR",
    rating: 5,
    quote:
      "Great deals and honest descriptions. The photos and condition badges make it easy to trust a seller, and support is always quick to respond.",
  },
  {
    name: "Rakibul Islam",
    role: "Seller",
    location: "Rajshahi, Bangladesh",
    initials: "RI",
    rating: 5,
    quote:
      "Selling pre-loved items here not only helps you earn—it also supports sustainable living. The ShopSphere community is polite, responsive, and genuinely reliable.",
  },
];

export default function GoodThingsAround() {
  return (
    // Extremely Light Green Background
    <section className="w-full border-y border-[#DCEFE2] bg-[#F3FAF5] py-14 sm:py-16">
      {/* Central Container: Same 6-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#157a47] shadow-sm border border-[#DCEFE2] sm:text-sm">
            <svg
              className="h-4 w-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
            </svg>
            Our Pride &amp; Reputation
          </span>

          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0b132b] sm:text-4xl lg:text-5xl">
            Good Things Happening{" "}
            <span className="text-[#157a47]">Around ShopSphere</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            Our greatest achievement is the trust and love of our community. Every day, thousands of buyers and sellers rely on ShopSphere to give quality pre-loved items a brand-new home.
          </p>
        </div>

        {/* Trust Stats Bar */}
        <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#DCEFE2] bg-white p-6 shadow-[0_2px_12px_rgba(21,122,71,0.04)] sm:grid-cols-4 sm:gap-6">
          {highlights.map((item) => (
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

        {/* Testimonials Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-[#DCEFE2] bg-white p-6 shadow-[0_2px_12px_rgba(21,122,71,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#157a47]/50 hover:shadow-md"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <svg
                      key={idx}
                      className="h-4 w-4 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>
              </div>

              {/* User Info */}
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eaf5eb] text-sm font-extrabold text-[#157a47]">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#0b132b]">
                    {item.name}
                  </p>
                  <p className="truncate text-xs font-medium text-slate-500">
                    {item.role} • {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#CBE8D4] bg-white px-6 py-6 text-center shadow-sm sm:flex-row sm:text-left">
          <div>
            <h3 className="text-lg font-extrabold text-[#0b132b] sm:text-xl">
              Want to share your ShopSphere experience?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Your stories and feedback help make our community even stronger.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#157a47] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#11633a]"
          >
            Share Your Feedback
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
    </section>
  );
}