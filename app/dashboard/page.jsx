"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/app/lib/auth-client";

export default function DashboardRedirectPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;

    const user = session?.user;
    if (!user) {
      router.replace("/login");
      return;
    }

    const role = user.role || "buyer";
    if (role === "admin") router.replace("/dashboard/admin");
    else if (role === "seller") router.replace("/dashboard/seller");
    else router.replace("/dashboard/user");
  }, [isPending, session, router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center text-sm text-slate-500">
      Loading dashboard...
    </div>
  );
}