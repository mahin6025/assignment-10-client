import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "./app/lib/auth";

export async function proxy(request) {
  // Get the current user session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Check if the user is authenticated
  if (!session?.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Allow authenticated users to continue
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/dashboard/:path*" ,"/products/:path+"],
};
