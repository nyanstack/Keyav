import { NextRequest, NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

// Initialize SendGrid with API key from environment variables
const sendGridApiKey = process.env.SENDGRID_API_KEY;
const sendGridFromEmail = process.env.SENDGRID_FROM_EMAIL || "noreply@keyav.com";
const sendGridToEmail = process.env.SENDGRID_TO_EMAIL || process.env.SENDGRID_FROM_EMAIL || "info@keyav.com";

if (sendGridApiKey) {
  sgMail.setApiKey(sendGridApiKey);
}

interface ContactRequest {
  name: string;
  email: string;
  message: string;
}

/**
 * POST /api/contact
 * Sends contact form email via SendGrid
 * 
 * Request body:
 * - name: Sender's name (required)
 * - email: Sender's email (required)
 * - message: Message content (required)
 * 
 * Returns:
 * - success: boolean
 * - message: Status message
 */
export async function POST(request: NextRequest) {
  try {
    // Validate SendGrid configuration
    if (!sendGridApiKey) {
      console.error("SENDGRID_API_KEY is not set in environment variables");
      return NextResponse.json(
        { error: "Email service is not configured. Please contact Keyav support directly." },
        { status: 500 }
      );
    }

    // Parse and validate request body
    const body: ContactRequest = await request.json();
    const { name, email, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email address is required" },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Prepare email content
    const emailContent = {
      to: sendGridToEmail,
      from: sendGridFromEmail,
      replyTo: email,
      subject: `New Contact Form Submission from Keyav - ${name}`,
      text: `
New contact form submission from Keyav website:

Name: ${name}
Email: ${email}

Message:
${message}

---
This message was sent from the Keyav contact form.
      `.trim(),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0ea5e9; margin-bottom: 20px;">New Contact Form Submission</h2>
          <p style="color: #333; line-height: 1.6;">
            You have received a new message from the Keyav contact form.
          </p>
          <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>
          <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #0ea5e9; margin: 20px 0;">
            <p style="margin: 0 0 10px 0;"><strong>Message:</strong></p>
            <p style="margin: 0; white-space: pre-wrap; color: #333;">${message}</p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            This message was sent from the Keyav contact form.<br>
            Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
    };

    // Send email via SendGrid
    await sgMail.send(emailContent);

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been sent successfully. We'll get back to you soon!",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Keyav SendGrid contact form error:", error);

    // Handle SendGrid-specific errors
    if (error && typeof error === "object" && "response" in error) {
      const sgError = error as { response?: { body?: { errors?: Array<{ message?: string }> } } };
      const errorMessage = sgError.response?.body?.errors?.[0]?.message || "Failed to send email";

      return NextResponse.json(
        {
          error: `Email sending failed: ${errorMessage}. Please try again or contact Keyav support directly.`,
        },
        { status: 500 }
      );
    }

    // Handle general errors
    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred. Please try again or contact Keyav support.";

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

/**
 * GET /api/contact
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json(
    {
      service: "Keyav Contact API",
      status: "operational",
      sendGridConfigured: !!sendGridApiKey,
    },
    { status: 200 }
  );
}

