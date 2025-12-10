import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

// Initialize Stripe with secret key from environment variables
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  console.error("STRIPE_SECRET_KEY is not set in environment variables");
}

const stripe = new Stripe(stripeSecretKey || "", {
  apiVersion: "2024-11-20.acacia",
  typescript: true,
});

interface CheckoutRequest {
  priceId: string;
  classId?: number;
  className?: string;
}

/**
 * POST /api/checkout
 * Creates a Stripe Checkout session for Keyav class enrollment
 * 
 * Request body:
 * - priceId: Stripe price ID (required)
 * - classId: Class identifier (optional)
 * - className: Class name for metadata (optional)
 * 
 * Returns:
 * - sessionId: Stripe checkout session ID
 * - url: Redirect URL to Stripe Checkout
 */
export async function POST(request: NextRequest) {
  try {
    // Validate Stripe secret key
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: "Stripe configuration error. Please contact Keyav support." },
        { status: 500 }
      );
    }

    // Parse and validate request body
    const body: CheckoutRequest = await request.json();
    const { priceId, classId, className } = body;

    if (!priceId || typeof priceId !== "string") {
      return NextResponse.json(
        { error: "Price ID is required and must be a string" },
        { status: 400 }
      );
    }

    // Get base URL from environment variable
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // Map class IDs to environment variable price IDs if available (for production)
    const getPriceId = (id: number | undefined, defaultPriceId: string): string => {
      if (!id) return defaultPriceId;
      
      if (id === 1) {
        return process.env.NEXT_PUBLIC_STRIPE_BEGINNER_PRICE_ID || defaultPriceId;
      }
      if (id === 2) {
        return process.env.NEXT_PUBLIC_STRIPE_INTERMEDIATE_PRICE_ID || defaultPriceId;
      }
      if (id === 3) {
        return process.env.NEXT_PUBLIC_STRIPE_ADVANCED_PRICE_ID || defaultPriceId;
      }
      return defaultPriceId;
    };

    const finalPriceId = getPriceId(classId, priceId);

    // Create Stripe Checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: finalPriceId,
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${baseUrl}/booking/success?session_id={CHECKOUT_SESSION_ID}&class_id=${classId || ""}`,
      cancel_url: `${baseUrl}/booking/canceled`,
      metadata: {
        classId: classId?.toString() || "",
        className: className || "Keyav Group Class",
        brand: "Keyav",
      },
      customer_email: undefined, // Will be collected in checkout
      allow_promotion_codes: true,
      billing_address_collection: "required",
      // Branding
      submit_type: "pay",
    });

    if (!session.url) {
      throw new Error("Failed to create checkout session URL");
    }

    return NextResponse.json(
      {
        sessionId: session.id,
        url: session.url,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Keyav Stripe checkout error:", error);

    // Handle Stripe-specific errors
    if (error instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        {
          error: `Payment processing error: ${error.message}. Please try again or contact Keyav support.`,
        },
        { status: error.statusCode || 500 }
      );
    }

    // Handle general errors
    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred. Please contact Keyav support.";

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

/**
 * GET /api/checkout
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json(
    {
      service: "Keyav Checkout API",
      status: "operational",
      stripeConfigured: !!stripeSecretKey,
    },
    { status: 200 }
  );
}

