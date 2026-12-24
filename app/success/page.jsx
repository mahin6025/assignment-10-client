import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { stripe } from "@/app/lib/stripe";
import { getTokenFromServer } from "@/app/lib/getTokenFromServer";

// ⚠️ dynamic / instant / io() — এই লাইনগুলো আর লাগবে না

function SuccessFallback() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50/60 px-4 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#157a47] border-t-transparent" />
        <p className="mt-4 text-sm text-slate-600">
          Verifying your payment, please wait...
        </p>
      </div>
    </main>
  );
}

async function SuccessContent({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <h1 className="text-lg font-bold text-red-800">Invalid Session</h1>
          <p className="mt-2 text-sm text-red-700">
            No payment session was found. Please return to your orders.
          </p>
          <Link
            href="/dashboard/user/orders"
            className="mt-4 inline-flex rounded-xl bg-[#157a47] px-4 py-2 text-sm font-bold text-white"
          >
            Go to My Orders
          </Link>
        </div>
      </main>
    );
  }

  // ✅ রিকোয়েস্ট-টাইম রেন্ডারিং নিশ্চিত করে
  await connection();

  const session = await stripe.checkout.sessions.retrieve(session_id);

  if (session.status === "open") {
    redirect("/");
  }

  const isPaid = session.payment_status === "paid";
  const meta = session.metadata || {};

  let orderNumber = null;
  let orderError = null;

  if (isPaid) {
    try {
      const token = await getTokenFromServer();
      if (!token) {
        throw new Error(
          "Session expired. Please log in and check My Orders."
        );
      }
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

      const res = await fetch(`${apiUrl}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          listingId: meta.listingId,
          quantity: Number(meta.quantity || 1),
          stripeSessionId: session.id,
          customer: {
            name: meta.buyerName || "",
            email: meta.buyerEmail || "",
            phone: meta.buyerPhone || "",
            address: meta.buyerAddress || "",
          },
        }),
        cache: "no-store",
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Order confirmation failed");
      }
      orderNumber = data?.orderNumber || null;
    } catch (err) {
      orderError = err.message || "Order confirmation failed";
    }
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-slate-50/60 px-4 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
            isPaid && !orderError
              ? "bg-emerald-100 text-emerald-600"
              : "bg-amber-100 text-amber-600"
          }`}
        >
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
            {isPaid && !orderError ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            )}
          </svg>
        </div>

        <h1 className="mt-5 text-2xl font-black text-[#0b132b]">
          {isPaid && !orderError
            ? "Payment Successful!"
            : isPaid
            ? "Payment Received"
            : "Payment Processing"}
        </h1>

        {isPaid && !orderError && (
          <>
            <p className="mt-3 text-sm text-slate-600">
              Thank you for your purchase! A confirmation has been sent to{" "}
              <span className="font-semibold text-slate-900">
                {session.customer_details?.email || meta.buyerEmail}
              </span>
              .
            </p>
            {orderNumber && (
              <p className="mt-3 inline-flex rounded-lg bg-[#eaf5eb] px-3 py-1.5 text-sm font-bold text-[#157a47]">
                Order #{orderNumber}
              </p>
            )}
          </>
        )}

        {isPaid && orderError && (
          <p className="mt-3 text-sm text-red-600">
            Payment succeeded, but we could not confirm your order automatically
            ({orderError}). Please check{" "}
            <Link href="/dashboard/user/orders" className="font-bold underline">
              My Orders
            </Link>{" "}
            or contact support with session ID: {session.id}.
          </p>
        )}

        {!isPaid && (
          <p className="mt-3 text-sm text-slate-600">
            Your payment is still processing. Once confirmed, your order will be
            created automatically.
          </p>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/user/orders"
            className="rounded-xl bg-[#157a47] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#11633a]"
          >
            View My Orders
          </Link>
          <Link
            href="/products"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:border-[#157a47]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function SuccessPage({ searchParams }) {
  return (
    <Suspense fallback={<SuccessFallback />}>
      <SuccessContent searchParams={searchParams} />
    </Suspense>
  );
}