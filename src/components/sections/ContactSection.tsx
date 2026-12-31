"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DroneWaveBand } from "@/components/ui/DroneHorizonBg";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

type ContactChannelMode = "mail" | "whatsapp" | "instagram";

interface ApiResponseActions {
  whatsappUrl: string;
  instagramUrl: string;
  mailtoUrl: string;
  formattedText: string;
}

export function ContactSection() {
  const { contact, services } = SITE_CONFIG;

  const [inquiryType, setInquiryType] = useState<"Internship / Placement" | "Freelance Project">(
    "Internship / Placement"
  );
  const [selectedService, setSelectedService] = useState<string>(services[0].title);
  const [channelMode, setChannelMode] = useState<ContactChannelMode>("whatsapp");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedForIg, setCopiedForIg] = useState(false);

  const [status, setStatus] = useState<{
    state: "idle" | "submitting" | "success" | "error";
    text?: string;
    actions?: ApiResponseActions;
  }>({ state: "idle" });

  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setInquiryType("Freelance Project");
        setSelectedService(custom.detail);
      }
    };
    window.addEventListener("portfolio:select-service", handleServiceSelect);
    return () => window.removeEventListener("portfolio:select-service", handleServiceSelect);
  }, []);

  const buildClientPayloadText = () =>
    [
      "Hi Devansh,",
      "",
      `Name: ${name.trim() || "Portfolio Visitor"}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Inquiry Type: ${inquiryType}`,
      inquiryType === "Freelance Project" ? `Service: ${selectedService}` : null,
      "",
      "Message:",
      message.trim() || "Hello! I'd like to connect regarding an opportunity or project.",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

  const liveWhatsAppUrl = `${contact.whatsappUrl}?text=${encodeURIComponent(
    buildClientPayloadText()
  )}`;
  const liveMailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
    `[Portfolio · ${inquiryType}] Inquiry${name.trim() ? ` from ${name.trim()}` : ""}`
  )}&body=${encodeURIComponent(buildClientPayloadText())}`;

  const handleCopyText = async (id: string, value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const handleCopyForInstagram = async () => {
    try {
      await navigator.clipboard.writeText(
        status.actions?.formattedText || buildClientPayloadText()
      );
      setCopiedForIg(true);
      window.setTimeout(() => setCopiedForIg(false), 2600);
    } catch {
      setCopiedForIg(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          inquiryType,
          service: inquiryType === "Freelance Project" ? selectedService : undefined,
          channel: channelMode,
          message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        actions?: ApiResponseActions;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          state: "error",
          text: data.error || "Could not submit your inquiry. Please check your inputs.",
        });
        return;
      }

      if (channelMode === "instagram" && data.actions?.formattedText) {
        try {
          await navigator.clipboard.writeText(data.actions.formattedText);
          setCopiedForIg(true);
        } catch {
          // Ignore clipboard write restrictions
        }
      }

      setStatus({
        state: "success",
        text: data.message || "Your inquiry has been processed.",
        actions: data.actions,
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        state: "error",
        text: "Network error while sending your message. Please try again.",
      });
    }
  };

  const channels = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: contact.phone,
      copyValue: contact.phone,
      href: contact.whatsappUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      value: `@${contact.instagramHandle}`,
      copyValue: `@${contact.instagramHandle}`,
      href: contact.instagram,
      icon: InstagramIcon,
      external: true,
    },
    {
      id: "email",
      label: "Email",
      value: contact.email,
      copyValue: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: "github",
      label: "GitHub",
      value: contact.github,
      copyValue: contact.github,
      href: contact.github,
      icon: GitHubIcon,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 md:py-28"
    >
      <DroneWaveBand />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          eyebrow="Get in Touch"
          title="Connect Directly on WhatsApp, Instagram or Mail."
          description="Reach out directly via WhatsApp, Instagram DM, or email for internships, placements, and freelance projects."
        />

        <h3 id="contact-heading" className="sr-only">
          Contact Information and Inquiry Form
        </h3>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            <GlassPanel variant="strong" className="p-6 sm:p-7">
              <p className="text-eyebrow font-display text-[11px] font-semibold text-[#d94f00] uppercase">
                Direct Channels
              </p>
              <p className="mt-1.5 text-sm leading-[1.6] text-[#1c120b]/75">
                Instant access to WhatsApp, Instagram, Email, and GitHub configured in{" "}
                <code className="rounded bg-[#fff7ed] px-1.5 py-0.5 font-sans text-xs font-semibold text-[#d94f00]">
                  src/config/site.ts
                </code>
                .
              </p>

              <div className="mt-5 space-y-3">
                {channels.map((channel) => {
                  const Icon = channel.icon;

                  return (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#1c120b]/10 bg-[#fff7ed] p-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1c120b]/10 bg-white text-[#d94f00]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-[#1c120b]">
                            {channel.label}
                          </p>
                          <p className="break-all font-sans text-xs font-medium leading-snug text-[#1c120b]/75 sm:break-words">
                            {channel.value}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(channel.id, channel.copyValue)}
                          aria-label={`Copy ${channel.label}`}
                          className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1c120b]/12 bg-white text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
                        >
                          {copiedId === channel.id ? (
                            <Check className="h-4 w-4 text-emerald-700" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                        <a
                          href={channel.href}
                          target={channel.external ? "_blank" : undefined}
                          rel={channel.external ? "noopener noreferrer" : undefined}
                          aria-label={`Open ${channel.label}`}
                          className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#ff6b00] text-white hover:bg-[#e05300]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {contact.resumeUrl ? (
                <div className="mt-5 pt-2">
                  <MagneticButton
                    href={contact.resumeUrl}
                    external
                    variant="glass"
                    className="w-full"
                    cursorLabel="PDF"
                  >
                    <FileDown className="h-4 w-4" />
                    <span>View Resume</span>
                  </MagneticButton>
                </div>
              ) : null}
            </GlassPanel>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <GlassPanel variant="strong" className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <span className="text-eyebrow block font-display text-[11px] font-semibold text-[#1c120b]/80 uppercase">
                    Preferred Delivery Channel
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {(
                      [
                        { id: "whatsapp", label: "WhatsApp + Mail", icon: MessageCircle },
                        { id: "instagram", label: "Instagram + Mail", icon: InstagramIcon },
                        { id: "mail", label: "Email Only", icon: Mail },
                      ] as const
                    ).map((mode) => {
                      const Icon = mode.icon;
                      const active = channelMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setChannelMode(mode.id)}
                          className={`tactile-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border px-3 py-2 font-display text-xs font-semibold tracking-[0.03em] uppercase ${
                            active
                              ? "border-[#1c120b] bg-[#1c120b] text-white shadow-xs"
                              : "border-[#1c120b]/15 bg-[#fff7ed] text-[#1c120b] hover:border-[#ff6b00]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 text-[#ff8c1a]" />
                          <span>{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="text-eyebrow block font-display text-[11px] font-semibold text-[#1c120b]/80 uppercase">
                    Inquiry Focus
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {(
                      ["Internship / Placement", "Freelance Project"] as const
                    ).map((option) => {
                      const active = inquiryType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setInquiryType(option)}
                          className={`tactile-press min-h-[44px] rounded-[6px] border px-4 py-2 font-display text-xs font-semibold tracking-[0.04em] uppercase ${
                            active
                              ? "border-[#d94f00] bg-[#d94f00] text-white shadow-xs"
                              : "border-[#1c120b]/15 bg-[#fff7ed] text-[#1c120b] hover:border-[#ff6b00]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {inquiryType === "Freelance Project" ? (
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="text-eyebrow block font-display text-[11px] font-semibold text-[#1c120b]/80 uppercase"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="mt-2 h-11 w-full rounded-lg border border-[#1c120b]/15 bg-white px-3.5 text-base text-[#1c120b] sm:text-sm"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-eyebrow block font-display text-[11px] font-semibold text-[#1c120b]/80 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or client name"
                      className="mt-2 h-11 w-full rounded-lg border border-[#1c120b]/15 bg-white px-3.5 text-base text-[#1c120b] placeholder:text-[#1c120b]/45 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-eyebrow block font-display text-[11px] font-semibold text-[#1c120b]/80 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 h-11 w-full rounded-lg border border-[#1c120b]/15 bg-white px-3.5 text-base text-[#1c120b] placeholder:text-[#1c120b]/45 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-eyebrow block font-display text-[11px] font-semibold text-[#1c120b]/80 uppercase"
                  >
                    Project Brief or Opportunity Details
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, project scope, timeline, or questions…"
                    className="mt-2 w-full rounded-lg border border-[#1c120b]/15 bg-white p-3.5 text-base leading-[1.55] text-[#1c120b] placeholder:text-[#1c120b]/45 sm:text-sm"
                  />
                </div>

                {status.text ? (
                  <div
                    role="status"
                    className={`space-y-3 rounded-lg border px-4 py-3 text-xs font-medium ${
                      status.state === "error"
                        ? "border-red-500/25 bg-red-50 text-red-700"
                        : "border-emerald-600/25 bg-emerald-50 text-emerald-900"
                    }`}
                  >
                    <p>{status.text}</p>

                    {status.state === "success" && status.actions ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        <a
                          href={status.actions.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#1c120b] px-3 py-1.5 font-display text-xs font-semibold text-white uppercase hover:bg-[#d94f00]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#ff8c1a]" />
                          <span>Send on WhatsApp</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={status.actions.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleCopyForInstagram}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#1c120b]/15 bg-white px-3 py-1.5 font-display text-xs font-semibold text-[#1c120b] uppercase hover:border-[#ff6b00]"
                        >
                          <InstagramIcon className="h-3.5 w-3.5 text-[#d94f00]" />
                          <span>
                            {copiedForIg ? "Copied · Open IG DM" : "Copy & Open Instagram DM"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={status.actions.mailtoUrl}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#1c120b]/15 bg-white px-3 py-1.5 font-display text-xs font-semibold text-[#1c120b] uppercase hover:border-[#ff6b00]"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#d94f00]" />
                          <span>Open Mail App</span>
                        </a>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={liveWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[6px] border border-[#1c120b]/15 bg-[#fff7ed] px-3 py-2 font-display text-xs font-semibold text-[#1c120b] uppercase hover:border-[#ff6b00] hover:text-[#d94f00]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#ff6b00]" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={contact.instagramDmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleCopyForInstagram}
                      className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[6px] border border-[#1c120b]/15 bg-[#fff7ed] px-3 py-2 font-display text-xs font-semibold text-[#1c120b] uppercase hover:border-[#ff6b00] hover:text-[#d94f00]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5 text-[#d94f00]" />
                      <span>{copiedForIg ? "Copied · IG DM" : "Instagram DM"}</span>
                    </a>

                    <a
                      href={liveMailtoUrl}
                      className="tactile-press inline-flex min-h-[42px] items-center gap-1.5 rounded-[6px] border border-[#1c120b]/15 bg-[#fff7ed] px-3 py-2 font-display text-xs font-semibold text-[#1c120b] uppercase hover:border-[#ff6b00] hover:text-[#d94f00]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#d94f00]" />
                      <span>Mail</span>
                    </a>
                  </div>

                  <MagneticButton
                    type="submit"
                    disabled={status.state === "submitting"}
                    variant="primary"
                    cursorLabel="Send"
                    className="w-full sm:w-auto"
                  >
                    <span>
                      {status.state === "submitting"
                        ? "Sending…"
                        : channelMode === "whatsapp"
                          ? "Send Inquiry (Mail + WhatsApp)"
                          : channelMode === "instagram"
                            ? "Send Inquiry (Mail + IG)"
                            : "Send Inquiry to Mail"}
                    </span>
                    <Send className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </form>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
