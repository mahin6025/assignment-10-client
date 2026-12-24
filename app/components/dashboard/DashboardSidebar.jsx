"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = {
  buyer: [
    { name: "Overview", href: "/dashboard/user", exact: true },
    { name: "My Orders", href: "/dashboard/user/orders" },
    { name: "My Reviews", href: "/dashboard/user/reviews" },
    { name: "Become a Seller", href: "/dashboard/user/become-seller" },
    { name: "Profile", href: "/dashboard/user/profile" },
  ],
  seller: [
    { name: "Overview", href: "/dashboard/seller", exact: true },
    { name: "My Listings", href: "/dashboard/seller/listings" },
    { name: "Create Listing", href: "/dashboard/seller/create" },
    { name: "My Sales", href: "/dashboard/seller/sales" },
    { name: "My Purchases", href: "/dashboard/seller/purchases" },
    { name: "Profile", href: "/dashboard/seller/profile" },
  ],
  admin: [
    { name: "Overview", href: "/dashboard/admin", exact: true },
    { name: "Users", href: "/dashboard/admin/users" },
    { name: "Sellers", href: "/dashboard/admin/sellers" },
    { name: "Listings", href: "/dashboard/admin/listings" },
    { name: "Categories", href: "/dashboard/admin/categories" },
    { name: "Orders", href: "/dashboard/admin/orders" },
    { name: "Transactions", href: "/dashboard/admin/transactions" },
    { name: "Reviews", href: "/dashboard/admin/reviews" },
     { name: "Profile", href: "/dashboard/admin/profile" },
  ],
};

export default function DashboardSidebar({ role, open, onClose }) {
  const pathname = usePathname();
 const items = MENU[role] || MENU.buyer;

  const isActive = (href, exact) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-200 bg-white p-4 transition-transform lg:static lg:translate-x-0 lg:rounded-2xl lg:border ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between lg:mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {role === "admin" ? "Admin Panel" : role === "seller" ? "Seller Panel" : "My Account"}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {items.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#157a47] text-white"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#157a47]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}