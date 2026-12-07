import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

interface ContactPayload {
  name?: string;
  email?: string;
  inquiryType?: string;
  service?: string;
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

  if (resendApiKey && recipientEmail) {
    const subjectLine = service
      ? `[Portfolio · ${inquiryType}] ${service} — from ${name}`
      : `[Portfolio · ${inquiryType}] Message from ${name}`;

    const textContent = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Inquiry Type: ${inquiryType}`,
      service ? `Service: ${service}` : null,
      "",
      "Message:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
        to: [recipientEmail],
        reply_to: email,
        subject: subjectLine,
        text: textContent,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email relay rejected the request. Please verify RESEND_API_KEY and recipient settings.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "delivered",
      message: "Your message has been delivered directly to Devansh.",
    });
  }

  // Honest fallback when mail provider / recipient email isn't configured yet
  console.info("[Portfolio Contact Submission]", {
    name,
    email,
    inquiryType,
    service,
    messageLength: message.length,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    mode: "recorded",
    message: recipientEmail
      ? "Message validated on the server. Set RESEND_API_KEY in .env to enable outbound email delivery."
      : "Message validated on the server. Populate contact.email in src/config/site.ts and RESEND_API_KEY in .env to enable outbound email delivery.",
  });
}
