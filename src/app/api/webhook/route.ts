import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { generatePdf } from "@/lib/generate-pdf";
import { sendEmail } from "@/lib/resend";
import { sendCertifiedMail } from "@/lib/lob";
import Stripe from "stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return new Response("Missing stripe-signature header", { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET environment variable is not set");
    return new Response("Server configuration error", { status: 500 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error(`Webhook signature verification failed: ${message}`);
    return new Response(`Webhook Error: ${message}`, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    try {
      await handleCheckoutCompleted(session);
    } catch (error) {
      console.error("Error processing checkout.session.completed:", error);
      return new Response("Error processing webhook", { status: 500 });
    }
  }

  return new Response("OK", { status: 200 });
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const metadata = session.metadata;
  if (!metadata) {
    throw new Error("No metadata found on checkout session");
  }

  const letterText = metadata.letterFull || metadata.letter;
  const letterType = metadata.letterType;
  const customerEmail = session.customer_email || session.customer_details?.email;

  if (!letterText) {
    throw new Error("No letter text found in session metadata");
  }

  if (!customerEmail) {
    throw new Error("No customer email found in session");
  }

  // Parse letter to extract sender/recipient info for the PDF
  const lines = letterText.split("\n").filter((l) => l.trim() !== "");
  const senderName = lines[0] || "Customer";
  const senderAddress = lines[1] || "";
  const senderCityStateZip = lines[2] || "";

  // Find recipient block (typically after sender + date)
  let recipientName = "";
  let recipientAddress = "";
  let recipientCityStateZip = "";

  // Look for the recipient info after the date line
  for (let i = 3; i < Math.min(lines.length, 10); i++) {
    if (lines[i] && !lines[i].match(/^\d|^[A-Z][a-z]+ \d/)) {
      recipientName = lines[i];
      recipientAddress = lines[i + 1] || "";
      recipientCityStateZip = lines[i + 2] || "";
      break;
    }
  }

  const letterTypeLabels: Record<string, string> = {
    validation: "Debt Validation Request",
    cease: "Cease Communication Demand",
    violation: "FDCPA Violation Complaint",
    bundle: "Complete Defense Bundle",
  };

  const subject = letterTypeLabels[letterType] || "Legal Letter";
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Generate PDF
  const pdfBuffer = generatePdf({
    letterText,
    senderName,
    senderAddress,
    senderCityStateZip,
    recipientName,
    recipientAddress,
    recipientCityStateZip,
    subject,
    date,
  });

  // Send confirmation email with PDF attached
  await sendEmail({
    to: customerEmail,
    subject: `Your ${subject} is Ready - DebtDefend`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1a1a1a;">Your Letter is Ready</h1>
        <p>Thank you for using DebtDefend. Your <strong>${subject}</strong> has been generated and is attached to this email as a PDF.</p>
        <h2 style="color: #333; font-size: 18px;">What Happens Next</h2>
        <ol style="line-height: 1.8;">
          <li><strong>Review your letter</strong> - Check the attached PDF for accuracy</li>
          <li><strong>Certified mail</strong> - We will send your letter via USPS Certified Mail with Return Receipt within 24 hours</li>
          <li><strong>Tracking</strong> - You will receive tracking information once the letter is mailed</li>
          <li><strong>Response deadline</strong> - The collector has 30 days to respond to a validation request</li>
        </ol>
        <p style="margin-top: 24px; padding: 16px; background: #f0fdf4; border-radius: 8px; border: 1px solid #bbf7d0;">
          <strong>Keep this email for your records.</strong> The attached letter and your sending receipt serve as proof of your formal dispute.
        </p>
        <hr style="margin: 32px 0; border: none; border-top: 1px solid #e5e7eb;" />
        <p style="color: #6b7280; font-size: 12px;">
          DebtDefend provides document generation services. This does not constitute legal advice.
          If you need legal representation, please consult a consumer rights attorney.
        </p>
      </div>
    `,
    attachments: [
      {
        filename: `DebtDefend-${letterType}-letter-${date.replace(/[, ]+/g, "-")}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  });

  // Send via certified mail through Lob
  // Parse addresses for Lob format
  const senderParts = senderCityStateZip.match(/^(.+),\s*([A-Z]{2})\s*(\d{5}(-\d{4})?)$/);
  const recipientParts = recipientCityStateZip.match(/^(.+),\s*([A-Z]{2})\s*(\d{5}(-\d{4})?)$/);

  if (senderParts && recipientParts) {
    const htmlContent = `
      <html>
        <body style="font-family: Arial, sans-serif; padding: 1in; font-size: 11pt; line-height: 1.6;">
          ${letterText.split("\n\n").map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("")}
        </body>
      </html>
    `;

    await sendCertifiedMail(
      {
        name: recipientName,
        address_line1: recipientAddress,
        address_city: recipientParts[1],
        address_state: recipientParts[2],
        address_zip: recipientParts[3],
      },
      {
        name: senderName,
        address_line1: senderAddress,
        address_city: senderParts[1],
        address_state: senderParts[2],
        address_zip: senderParts[3],
      },
      htmlContent
    );
  } else {
    console.error(
      "Could not parse addresses for certified mail. Skipping Lob send.",
      { senderCityStateZip, recipientCityStateZip }
    );
  }
}
