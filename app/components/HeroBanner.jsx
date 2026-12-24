import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="w-full bg-white py-4 sm:py-6">
      {/* Central Container: 4-finger Left & Right Gap */}
     <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[380px] w-full items-center overflow-hidden rounded-2xl bg-[#f1f7f0] sm:min-h-[430px] sm:rounded-3xl lg:min-h-[480px]">
          {/* Background Image from public/banner.png */}
          <Image
            src="/banner.png"
            alt="ShopSphere Banner"
            fill
            priority
            className="object-cover object-right"
          />

          {/* Soft Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#f1f7f0] via-[#f1f7f0]/95 to-[#f1f7f0]/15 lg:from-[#f1f7f0] lg:via-[#f1f7f0]/85 lg:to-transparent" />

          {/* Left Content */}
          <div className="relative z-10 w-full max-w-2xl px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#d7eed8] px-4 py-1.5 text-xs font-semibold text-[#157a47] sm:text-sm">
              {/* Recycle / Refresh Icon */}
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
              <span>Give Pre-Loved Items a New Home</span>
            </div>

            {/* Main Heading - Large & Bold */}
            <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-[68px]">
              <span className="block text-[#0b132b]">Buy Smart.</span>
              <span className="block text-[#157a47]">Sell Better.</span>
            </h1>

            {/* Description - Medium Large */}
            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-slate-700 sm:text-lg lg:text-xl">
              Discover great deals on pre-owned goods or sell your items easily!
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* Explore Listings Button */}
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#157a47] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#11633a] sm:text-base"
              >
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
                    d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"
                  />
                </svg>
                <span>Explore Listings</span>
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
                    d="M5 12h14m-6-6 6 6-6 6"
                  />
                </svg>
              </Link>

              {/* Start Selling Button */}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2.5 rounded-lg border-2 border-slate-800 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-900 backdrop-blur-sm transition hover:bg-white sm:text-base"
              >
                {/* Store Icon */}
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 9l1.5-5h15L21 9M4 9v11h16V9M9 20v-6h6v6"
                  />
                </svg>
                <span>Owner Dashboard</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}