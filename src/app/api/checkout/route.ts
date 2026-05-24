import { NextRequest } from "next/server";
import { stripe, PRODUCTS, ProductKey } from "@/lib/stripe";

export const runtime = "nodejs";

interface CheckoutRequestBody {
  letterType: string;
  letter: string;
  userEmail: string;
}

const LETTER_TYPE_TO_PRODUCT: Record<string, ProductKey> = {
  validation: "debt_validation",
  cease: "cease_communication",
  violation: "fdcpa_complaint",
  bundle: "complete_bundle",
};

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequestBody = await request.json();

    const { letterType, letter, userEmail } = body;

    if (!letterType || !letter || !userEmail) {
      return Response.json(
        { error: "Missing required fields: letterType, letter, userEmail" },
        { status: 400 }
      );
    }

    const productKey = LETTER_TYPE_TO_PRODUCT[letterType];
    if (!productKey) {
      return Response.json(
        { error: `Invalid letterType. Must be one of: ${Object.keys(LETTER_TYPE_TO_PRODUCT).join(", ")}` },
        { status: 400 }
      );
    }

    const product = PRODUCTS[productKey];

    const appUrl = process.env.NEXT_PUBLIC_APP_URL;
    if (!appUrl) {
      console.error("NEXT_PUBLIC_APP_URL environment variable is not set");
      return Response.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: userEmail,
      line_items: [
        {
          price: product.priceId,
          quantity: 1,
        },
      ],
      metadata: {
        letterType,
        letter: letter.substring(0, 500),
        letterFull: letter,
      },
      success_url: `${appUrl}/defend/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/defend`,
    });

    return Response.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("Checkout error:", error);

    if (error instanceof SyntaxError) {
      return Response.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    return Response.json(
      { error: "Failed to create checkout session. Please try again." },
      { status: 500 }
    );
  }
}
