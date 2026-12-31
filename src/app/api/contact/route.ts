import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

interface ContactPayload {
  name?: string;
  email?: string;
  inquiryType?: string;
  service?: string;
  channel?: "mail" | "whatsapp" | "instagram";
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildActionLinks({
  name,
  email,
  inquiryType,
  service,
  message,
}: {
  name: string;
  email: string;
  inquiryType: string;
  service: string;
  message: string;
}) {
  const formattedBody = [
    `Hi Devansh,`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry Type: ${inquiryType}`,
    service ? `Service: ${service}` : null,
    ``,
    `Message:`,
    message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const subject = service
    ? `[Portfolio · ${inquiryType}] ${service} — from ${name}`
    : `[Portfolio · ${inquiryType}] Inquiry from ${name}`;

  const whatsappUrl = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    formattedBody
  )}`;
  const instagramUrl = SITE_CONFIG.contact.instagramDmUrl;
  const mailtoUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(formattedBody)}`;

  return { formattedBody, subject, whatsappUrl, instagramUrl, mailtoUrl };
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot trap for automated spam
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "accepted" });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const inquiryType = (body.inquiryType ?? "General").trim();
  const service = (body.service ?? "").trim();
  const channel = body.channel ?? "mail";
  const message = (body.message ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (2–100 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { ok: false, error: "Message should be between 10 and 3000 characters." },
      { status: 400 }
    );
  }

  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL || SITE_CONFIG.contact.email;
  const resendApiKey = process.env.RESEND_API_KEY;
  const waAccessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const waPhoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  const { formattedBody, subject, whatsappUrl, instagramUrl, mailtoUrl } =
    buildActionLinks({ name, email, inquiryType, service, message });

  let emailDelivered = false;
  let whatsappDelivered = false;

  // 1. Outbound email delivery to devanshpaulistya@gmail.com when RESEND_API_KEY is configured
  if (resendApiKey && recipientEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: email,
          subject: `${subject} [via ${channel.toUpperCase()}]`,
          text: `${formattedBody}\n\n---\nSelected Channel: ${channel}\nWhatsApp Target: ${SITE_CONFIG.contact.phone}\nInstagram Target: @${SITE_CONFIG.contact.instagramHandle}`,
        }),
      });
      emailDelivered = resendRes.ok;
    } catch {
      emailDelivered = false;
    }
  }

  // 2. Optional Meta WhatsApp Cloud API delivery when credentials are set in environment
  if (waAccessToken && waPhoneNumberId) {
    try {
      const waRes = await fetch(
        `https://graph.facebook.com/v21.0/${waPhoneNumberId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${waAccessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: SITE_CONFIG.contact.whatsappNumber,
            type: "text",
            text: { body: formattedBody.slice(0, 4096) },
          }),
        }
      );
      whatsappDelivered = waRes.ok;
    } catch {
      whatsappDelivered = false;
    }
  }

  console.info("[Portfolio Contact Submission]", {
    name,
    email,
    inquiryType,
    service,
    channel,
    emailDelivered,
    whatsappDelivered,
    timestamp: new Date().toISOString(),
  });

  const statusNote = emailDelivered
    ? whatsappDelivered
      ? "Delivered directly to your email and WhatsApp Cloud API."
      : "Email sent directly to devanshpaulistya@gmail.com. Use the direct launch button below to send via WhatsApp or Instagram."
    : "Inquiry validated on the server. Use the instant launch buttons below to send directly to WhatsApp, Instagram DM, or Mail (set RESEND_API_KEY / WHATSAPP_ACCESS_TOKEN in .env for background relay).";

  return NextResponse.json({
    ok: true,
    mode: emailDelivered || whatsappDelivered ? "delivered" : "handoff",
    emailDelivered,
    whatsappDelivered,
    message: statusNote,
    actions: {
      whatsappUrl,
      instagramUrl,
      mailtoUrl,
      formattedText: formattedBody,
    },
  });
}
