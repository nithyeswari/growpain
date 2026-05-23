import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getDb } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !secret || secret.startsWith("whsec_replace")) {
    return NextResponse.json(
      { error: "webhook signing secret not configured" },
      { status: 400 },
    );
  }

  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(raw, signature, secret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "bad signature";
    return NextResponse.json({ error: msg }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const plantSlug = session.metadata?.plantSlug ?? "unknown";
      try {
        // Keyed on session.id so duplicate webhook deliveries are idempotent.
        await getDb()
          .collection("orders")
          .doc(session.id)
          .set(
            {
              stripeSessionId: session.id,
              plantSlug,
              amountCents: session.amount_total ?? 0,
              currency: session.currency ?? "usd",
              email: session.customer_details?.email ?? null,
              createdAt: Date.now(),
            },
            { merge: false },
          );
      } catch (err) {
        console.error("[stripe] failed to persist order:", err);
      }
      console.log(
        `[stripe] order paid — plant=${plantSlug} amount=${session.amount_total} email=${session.customer_details?.email}`,
      );
      break;
    }
    case "checkout.session.expired":
    case "payment_intent.payment_failed":
      console.log(`[stripe] ${event.type}`);
      break;
    default:
      // ignore the rest for now
      break;
  }

  return NextResponse.json({ received: true });
}
