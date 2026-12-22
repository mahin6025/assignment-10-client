import Image from "next/image";
import Link from "next/link";

//你自己的/প্রজেক্টের সোশ্যাল লিংক এখানে বসাও
const socialLinks = {
  facebook: "https://www.facebook.com/shopsphere",
  x: "https://x.com/shopsphere",
  youtube: "https://www.youtube.com/@shopsphere",
  instagram: "https://www.instagram.com/shopsphere",
  linkedin: "https://www.linkedin.com/company/shopsphere",
};

export default function Footer() {
  return (
    <footer className="w-full bg-white py-6 sm:py-8">
      {/* Central Container: Same 4-finger Left & Right Gap */}
      <div className="mx-auto w-full max-w-[1760px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:px-8 lg:px-10 lg:py-9">
          
          {/* Main Footer Row */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-0">
            
            {/* 1. Brand Info & Socials */}
            <div className="flex flex-col justify-between border-b border-slate-200 pb-6 lg:w-[28%] lg:border-b-0 lg:pb-0 lg:pr-8">
              <div>
                <Link href="/" className="inline-flex items-center gap-2.5">
                  <Image
                    src="/logo.png"
                    alt="ShopSphere Logo"
                    width={44}
                    height={44}
                    className="h-10 w-10 object-contain sm:h-11 sm:w-11"
                  />
                  <span className="text-2xl font-extrabold tracking-tight">
                    <span className="text-slate-900">Shop</span>
                    <span className="text-[#157a47]">Sphere</span>
                  </span>
                </Link>

                <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-700 sm:text-sm">
                  Buy, sell and connect with your community through pre-owned products.
                </p>
              </div>

              {/* Social Icons - Click to open respective app/site */}
              <div className="mt-5 flex items-center gap-2.5">
                {/* Facebook */}
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white transition hover:bg-[#157a47]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>

                {/* X (Twitter) */}
                <a
                  href={socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white transition hover:bg-[#157a47]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white transition hover:bg-[#157a47]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white transition hover:bg-[#157a47]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-white transition hover:bg-[#157a47]"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Vertical Divider 1 (Desktop) */}
            <div className="hidden w-px shrink-0 bg-slate-200 lg:block" />

            {/* 2. Quick Navigation */}
            <div className="border-b border-slate-200 pb-6 lg:w-[27%] lg:border-b-0 lg:pb-0 lg:px-8">
              <h4 className="text-sm font-bold text-slate-900 sm:text-base">
                Quick Navigation
              </h4>

              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700">
                <div className="flex flex-col gap-2.5">
                  <Link href="/" className="transition hover:text-[#157a47]">
                    Home
                  </Link>
                  <Link href="/products" className="transition hover:text-[#157a47]">
                    Product Listing
                  </Link>
                  <Link href="/products" className="transition hover:text-[#157a47]">
                    Categories
                  </Link>
                </div>

                <div className="flex flex-col gap-2.5">
                  <Link href="/about" className="transition hover:text-[#157a47]">
                    About us
                  </Link>
                  <Link href="/contact" className="transition hover:text-[#157a47]">
                    Contact
                  </Link>
                </div>
              </div>
            </div>

            {/* Vertical Divider 2 (Desktop) */}
            <div className="hidden w-px shrink-0 bg-slate-200 lg:block" />

            {/* 3. Get in Touch */}
            <div className="border-b border-slate-200 pb-6 lg:w-[27%] lg:border-b-0 lg:pb-0 lg:px-8">
              <h4 className="text-sm font-bold text-slate-900 sm:text-base">
                Get in Touch
              </h4>

              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <svg
                    className="h-4 w-4 shrink-0 text-slate-800"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <a
                    href="mailto:support@shopsphere.com"
                    className="break-all transition hover:text-[#157a47]"
                  >
                    support@shopsphere.com
                  </a>
                </li>

                <li className="flex items-center gap-2.5">
                  <svg
                    className="h-4 w-4 shrink-0 text-slate-800"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                  </svg>
                  <a
                    href="tel:+8801234567890"
                    className="transition hover:text-[#157a47]"
                  >
                    +880 1234 567890
                  </a>
                </li>

                <li className="flex items-center gap-2.5">
                  <svg
                    className="h-4 w-4 shrink-0 text-slate-800"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span>Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>

            {/* Vertical Divider 3 (Desktop) */}
            <div className="hidden w-px shrink-0 bg-slate-200 lg:block" />

            {/* 4. Copyright */}
            <div className="flex flex-1 items-center justify-center pt-1 lg:pt-0 lg:pl-8">
              <p className="text-center text-xs text-slate-600 sm:text-sm">
                © 2026 ShopSphere. All rights reserved.
              </p>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}