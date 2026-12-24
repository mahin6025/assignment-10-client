import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/app/lib/stripe";
import { auth } from "@/app/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const { listingId, quantity: rawQty, customer } = body || {};
    const buyQty = Math.max(1, Math.floor(Number(rawQty) || 1));

    if (!listingId || typeof listingId !== "string") {
      return NextResponse.json(
        { error: "Valid listingId is required" },
        { status: 400 }
      );
    }

    // ১. লগইন চেক
    const session = await auth.api.getSession({ headers: await headers() });
    const user = session?.user;
    if (!user) {
      return NextResponse.json(
        { error: "Please log in to checkout" },
        { status: 401 }
      );
    }

    // ✅ ২. শুধু Buyer রোল চেক (Seller / Admin পারবে না)
    const userRole = String(user.role || "buyer").toLowerCase();
    if (userRole !== "buyer") {
      return NextResponse.json(
        { error: "Only buyer accounts can purchase items." },
        { status: 403 }
      );
    }

    // ৩. Express থেকে প্রোডাক্ট আনা (সার্ভার-টু-সার্ভার, CORS সমস্যা নেই)
    const pRes = await fetch(`${API_URL}/products/${listingId}`, {
      cache: "no-store",
    });
    if (!pRes.ok) {
      return NextResponse.json(
        { error: "Listing not found" },
        { status: 404 }
      );
    }
    const product = await pRes.json();

    const status = (product.status || "active").toLowerCase();
    const availQty =
      typeof product.quantity === "number"
        ? product.quantity
        : status === "sold"
        ? 0
        : 1;

    if (status === "sold" || availQty <= 0) {
      return NextResponse.json(
        { error: "This item is out of stock" },
        { status: 400 }
      );
    }

    if (!["approved", "active"].includes(status)) {
      return NextResponse.json(
        { error: "This listing is not available for purchase" },
        { status: 400 }
      );
    }

    if (buyQty > availQty) {
      return NextResponse.json(
        { error: `Only ${availQty} item(s) in stock` },
        { status: 400 }
      );
    }

    if (String(product.sellerId) === String(user.id)) {
      return NextResponse.json(
        { error: "You cannot buy your own listing" },
        { status: 400 }
      );
    }

    // ৪. দাম সার্ভার-সাইডে হিসাব (সেন্টে)
    const unitAmount = Math.round(Number(product.price || 0) * 100);
    if (!unitAmount || unitAmount < 1) {
      return NextResponse.json(
        { error: "Invalid product price" },
        { status: 400 }
      );
    }

    // ৫. কাস্টমার তথ্য ভ্যালিডেশন
    const buyerName = (customer?.name || user.name || "").trim();
    const buyerEmail = (customer?.email || user.email || "").trim();
    const buyerPhone = (customer?.phone || "").trim();
    const buyerAddress = (customer?.address || "").trim();

    if (!buyerName || !buyerEmail || !buyerPhone || !buyerAddress) {
      return NextResponse.json(
        { error: "Name, email, phone and address are required" },
        { status: 400 }
      );
    }

    const headersList = await headers();
    const origin =
      headersList.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.BETTER_AUTH_URL;

    // ৬. Stripe Checkout Session (ডাইনামিক price_data)
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.title || product.name || "ShopSphere Item",
              description: (product.description || "").slice(0, 300),
              images: product.image ? [product.image] : [],
            },
            unit_amount: unitAmount,
          },
          quantity: buyQty,
        },
      ],
      customer_email: buyerEmail,
      metadata: {
        listingId: String(listingId),
        quantity: String(buyQty),
        buyerId: String(user.id),
        buyerName,
        buyerEmail,
        buyerPhone,
        buyerAddress,
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?listingId=${listingId}&quantity=${buyQty}`,
    });

    return NextResponse.json({
      url: checkoutSession.url,
      sessionId: checkoutSession.id,
    });
  } catch (err) {
    console.error("Stripe session error:", err);
    return NextResponse.json(
      { error: err.message || "Checkout failed" },
      { status: 500 }
    );
  }
}