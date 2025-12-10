import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import sgMail from "@sendgrid/mail";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-11-20.acacia",
  typescript: true,
});

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

/**
 * POST /api/webhooks/stripe
 * Handles Stripe webhook events for payment confirmations
 * Sends automated emails via SendGrid when payments are successful
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    if (!webhookSecret) {
      console.error("STRIPE_WEBHOOK_SECRET is not configured");
      return NextResponse.json(
        { error: "Webhook secret not configured" },
        { status: 500 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error("Webhook signature verification failed:", err.message);
      return NextResponse.json(
        { error: `Webhook Error: ${err.message}` },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        
        // Send confirmation email to customer
        if (session.customer_email && process.env.SENDGRID_API_KEY) {
          const className = session.metadata?.className || "Keyav Group Class";
          const customerName = session.customer_details?.name || "Student";

          try {
            await sgMail.send({
              to: session.customer_email,
              from: process.env.SENDGRID_FROM_EMAIL || "noreply@keyav.com",
              subject: `Welcome to Keyav! Your ${className} Enrollment Confirmation`,
              text: `
Hello ${customerName},

Thank you for enrolling in ${className} with Keyav!

Your payment has been processed successfully. We're excited to have you join our learning community.

Next Steps:
1. Schedule your first class by visiting: ${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/booking?success=true
2. Check your email for class materials and preparation tips
3. Join our community to connect with other students

${session.metadata?.classId ? `Class ID: ${session.metadata.classId}` : ""}

If you have any questions, please don't hesitate to contact us at ${process.env.SENDGRID_TO_EMAIL || "info@keyav.com"}.

Welcome to Keyav!
The Keyav Team

---
Focus on Learning. Speak English with Confidence.
              `.trim(),
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                  <div style="background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
                    <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to Keyav!</h1>
                  </div>
                  <div style="background: white; padding: 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
                    <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                      Hello <strong>${customerName}</strong>,
                    </p>
                    <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                      Thank you for enrolling in <strong>${className}</strong> with Keyav!
                    </p>
                    <p style="color: #333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                      Your payment has been processed successfully. We're excited to have you join our learning community.
                    </p>
                    <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                      <h2 style="color: #0ea5e9; margin: 0 0 15px 0; font-size: 20px;">Next Steps:</h2>
                      <ol style="color: #333; margin: 0; padding-left: 20px;">
                        <li style="margin-bottom: 10px;">Schedule your first class by visiting: <a href="${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/booking?success=true" style="color: #0ea5e9;">Book Your Class</a></li>
                        <li style="margin-bottom: 10px;">Check your email for class materials and preparation tips</li>
                        <li style="margin-bottom: 10px;">Join our community to connect with other students</li>
                      </ol>
                    </div>
                    ${session.metadata?.classId ? `<p style="color: #666; font-size: 14px; margin: 20px 0 0 0;">Class ID: ${session.metadata.classId}</p>` : ""}
                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                      <p style="color: #666; font-size: 14px; margin: 0 0 10px 0;">
                        If you have any questions, please don't hesitate to contact us at 
                        <a href="mailto:${process.env.SENDGRID_TO_EMAIL || "info@keyav.com"}" style="color: #0ea5e9;">${process.env.SENDGRID_TO_EMAIL || "info@keyav.com"}</a>.
                      </p>
                      <p style="color: #0ea5e9; font-size: 16px; font-weight: 600; margin: 20px 0 0 0;">
                        Welcome to Keyav!
                      </p>
                      <p style="color: #666; font-size: 12px; margin: 10px 0 0 0;">
                        The Keyav Team<br>
                        <em>Focus on Learning. Speak English with Confidence.</em>
                      </p>
                    </div>
                  </div>
                </div>
              `,
            });

            console.log(`Confirmation email sent to ${session.customer_email} for ${className}`);
          } catch (emailError) {
            console.error("Failed to send confirmation email:", emailError);
            // Don't fail the webhook if email fails
          }
        }

        // Notify admin
        if (process.env.SENDGRID_API_KEY && process.env.SENDGRID_TO_EMAIL) {
          try {
            await sgMail.send({
              to: process.env.SENDGRID_TO_EMAIL,
              from: process.env.SENDGRID_FROM_EMAIL || "noreply@keyav.com",
              subject: `New Keyav Enrollment - ${session.metadata?.className || "Class"}`,
              text: `
New enrollment received:

Customer: ${session.customer_details?.name || "N/A"}
Email: ${session.customer_email || "N/A"}
Class: ${session.metadata?.className || "N/A"}
Amount: ${(session.amount_total || 0) / 100} ${session.currency?.toUpperCase() || "USD"}
Session ID: ${session.id}
              `.trim(),
            });
          } catch (emailError) {
            console.error("Failed to send admin notification:", emailError);
          }
        }

        break;
      }

      case "payment_intent.succeeded": {
        // Additional payment success handling if needed
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log(`PaymentIntent succeeded: ${paymentIntent.id}`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    console.error("Keyav Stripe webhook error:", error);
    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred processing the webhook";

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

