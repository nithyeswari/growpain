import { NextResponse } from "next/server";
import { getStripe, siteUrl } from "@/lib/stripe";
import { plantBySlug } from "@/lib/plants";

export async function POST(req: Request) {
  let slug: string | undefined;
  try {
    const body = (await req.json()) as { slug?: string };
    slug = body.slug;
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  if (!slug) {
    return NextResponse.json({ error: "missing slug" }, { status: 400 });
  }

  const plant = plantBySlug(slug);
  if (!plant) {
    return NextResponse.json({ error: "unknown plant" }, { status: 404 });
  }
  if (!plant.inStock) {
    return NextResponse.json({ error: "out of stock" }, { status: 409 });
  }

  const productName = plant.hasGerminationKit
    ? `${plant.name} — germination kit`
    : `${plant.name} (live plant)`;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: plant.priceCents,
            product_data: {
              name: productName,
              description: plant.poemLine,
              metadata: { plantSlug: plant.slug },
            },
          },
        },
      ],
      metadata: { plantSlug: plant.slug },
      success_url: `${siteUrl()}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl()}/plant/${plant.slug}?cancelled=1`,
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU", "IN"] },
      phone_number_collection: { enabled: true },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "checkout failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
