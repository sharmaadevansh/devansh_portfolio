"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Mail,
  Send,
  ShoppingBag,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { getAllCatalogProjects } from "@/lib/projects-catalog";
import { useProjectCart } from "@/lib/project-cart-store";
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

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function ContactSection() {
  const { contact, services } = SITE_CONFIG;
  const allCatalogProjects = useMemo(() => getAllCatalogProjects(), []);
  const {
    selectedIds,
    attachedToInquiry,
    removeProject,
    detachFromInquiry,
    openSheet,
  } = useProjectCart();

  const attachedProjects = useMemo(
    () =>
      attachedToInquiry
        ? allCatalogProjects.filter((p) => selectedIds.includes(p.id))
        : [],
    [allCatalogProjects, attachedToInquiry, selectedIds]
  );

  const [inquiryType, setInquiryType] = useState<"Internship / Placement" | "Freelance Project">(
    "Internship / Placement"
  );
  const [selectedService, setSelectedService] = useState<string>(services[0].title);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [status, setStatus] = useState<{
    state: "idle" | "submitting" | "success" | "error";
    text?: string;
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

  useEffect(() => {
    const handleAttachProjects = (event: Event) => {
      const custom = event as CustomEvent<string[]>;
      const titles = custom.detail;
      if (!titles || titles.length === 0) return;
      setMessage((prev) =>
        prev.trim().length > 0
          ? prev
          : `Hi Devansh, I shortlisted these projects for discussion: ${titles.join(", ")}. `
      );
    };
    window.addEventListener("portfolio:attach-projects", handleAttachProjects);
    return () => window.removeEventListener("portfolio:attach-projects", handleAttachProjects);
  }, []);

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ state: "submitting" });

    const attachedLine =
      attachedProjects.length > 0
        ? `[Shortlisted Projects: ${attachedProjects.map((p) => p.title).join(", ")}]\n\n`
        : "";
    const composedMessage =
      attachedLine && !message.includes("[Shortlisted Projects:")
        ? `${attachedLine}${message}`
        : message;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          inquiryType,
          service: inquiryType === "Freelance Project" ? selectedService : undefined,
          message: composedMessage,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          state: "error",
          text: data.error || "Could not submit your inquiry. Please check your inputs.",
        });
        return;
      }

      setStatus({
        state: "success",
        text: data.message || "Your inquiry has been received.",
      });
      setName("");
      setEmail("");
      setMessage("");
      detachFromInquiry();
    } catch {
      setStatus({
        state: "error",
        text: "Network error while sending your message. Please try again.",
      });
    }
  };

  const channels = [
    {
      id: "email",
      label: "Email",
      value: contact.email || "Pending configuration in site.ts",
      href: contact.email ? `mailto:${contact.email}` : "",
      icon: Mail,
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: contact.linkedin || "Pending configuration in site.ts",
      href: contact.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: contact.github || "Pending configuration in site.ts",
      href: contact.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      id: "leetcode",
      label: "LeetCode",
      value: contact.leetcode || "Pending configuration in site.ts",
      href: contact.leetcode,
      icon: Code2,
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
          index="07"
          eyebrow="Get in Touch"
          title="Let's Discuss Opportunities or Build Together."
          description="Centralized channels for recruiters, hiring managers, and freelance project inquiries."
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
              <p className="text-eyebrow font-display text-[11px] font-semibold text-[#00abe4] uppercase">
                Direct Channels
              </p>
              <p className="mt-1.5 text-sm leading-[1.6] text-[#1e375a]/75">
                All social links and contact channels are managed from{" "}
                <code className="rounded bg-[#f5f9fe] px-1.5 py-0.5 font-sans text-xs font-semibold text-[#2364d2]">
                  src/config/site.ts
                </code>
                .
              </p>

              <div className="mt-5 space-y-3">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  const configured = Boolean(channel.href);

                  return (
                    <div
                      key={channel.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#1e375a]/10 bg-[#f5f9fe] p-3.5"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1e375a]/10 bg-white text-[#2364d2]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-[#1e375a]">
                            {channel.label}
                          </p>
                          <p className="break-all font-sans text-xs font-medium leading-snug text-[#1e375a]/75 sm:break-words">
                            {channel.value}
                          </p>
                        </div>
                      </div>

                      {configured ? (
                        <div className="flex shrink-0 items-center gap-2">
                          {channel.id === "email" ? (
                            <button
                              type="button"
                              onClick={handleCopyEmail}
                              aria-label="Copy email address"
                              className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1e375a]/12 bg-white text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
                            >
                              {copiedEmail ? (
                                <Check className="h-4 w-4 text-emerald-700" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                          ) : null}
                          <a
                            href={channel.href}
                            target={channel.external ? "_blank" : undefined}
                            rel={channel.external ? "noopener noreferrer" : undefined}
                            aria-label={`Open ${channel.label}`}
                            className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#00abe4] text-white hover:bg-[#2373ff]"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      ) : (
                        <span className="shrink-0 rounded-full border border-[#1e375a]/12 bg-white px-2.5 py-1 font-sans text-[11px] font-medium text-[#1e375a]/70">
                          Awaiting URL
                        </span>
                      )}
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
                {attachedProjects.length > 0 ? (
                  <div className="rounded-lg border border-[#00abe4]/35 bg-[#eef5fc] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[0.04em] text-[#1e375a] uppercase">
                        <ShoppingBag className="h-3.5 w-3.5 text-[#00abe4]" />
                        <span>
                          Shortlisted Projects Attached ({attachedProjects.length})
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={openSheet}
                          className="text-xs font-semibold text-[#2364d2] hover:underline"
                        >
                          Edit List
                        </button>
                        <button
                          type="button"
                          onClick={detachFromInquiry}
                          className="text-xs font-medium text-[#1e375a]/65 hover:text-[#1e375a]"
                        >
                          Detach
                        </button>
                      </div>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {attachedProjects.map((proj) => (
                        <span
                          key={proj.id}
                          className="inline-flex items-center gap-1 rounded-full border border-[#2364d2]/25 bg-white px-2.5 py-1 text-xs font-medium text-[#1e375a]"
                        >
                          <span>{proj.title}</span>
                          <button
                            type="button"
                            onClick={() => removeProject(proj.id)}
                            aria-label={`Remove ${proj.title} from inquiry`}
                            className="inline-flex h-4 w-4 items-center justify-center rounded-full text-[#1e375a]/65 hover:bg-[#1e375a]/10 hover:text-[#1e375a]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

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
                  <span className="text-eyebrow block font-display text-[11px] font-semibold text-[#1e375a]/80 uppercase">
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
                              ? "border-[#2364d2] bg-[#2364d2] text-white shadow-xs"
                              : "border-[#1e375a]/15 bg-[#f5f9fe] text-[#1e375a] hover:border-[#00abe4]"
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
                      className="text-eyebrow block font-display text-[11px] font-semibold text-[#1e375a]/80 uppercase"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="mt-2 h-11 w-full rounded-lg border border-[#1e375a]/15 bg-white px-3.5 text-base text-[#1e375a] sm:text-sm"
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
                      className="text-eyebrow block font-display text-[11px] font-semibold text-[#1e375a]/80 uppercase"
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
                      className="mt-2 h-11 w-full rounded-lg border border-[#1e375a]/15 bg-white px-3.5 text-base text-[#1e375a] placeholder:text-[#1e375a]/45 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-eyebrow block font-display text-[11px] font-semibold text-[#1e375a]/80 uppercase"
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
                      className="mt-2 h-11 w-full rounded-lg border border-[#1e375a]/15 bg-white px-3.5 text-base text-[#1e375a] placeholder:text-[#1e375a]/45 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-eyebrow block font-display text-[11px] font-semibold text-[#1e375a]/80 uppercase"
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
                    className="mt-2 w-full rounded-lg border border-[#1e375a]/15 bg-white p-3.5 text-base leading-[1.55] text-[#1e375a] placeholder:text-[#1e375a]/45 sm:text-sm"
                  />
                </div>

                {status.text ? (
                  <div
                    role="status"
                    className={`rounded-lg border px-4 py-3 text-xs font-medium ${
                      status.state === "error"
                        ? "border-red-500/25 bg-red-50 text-red-700"
                        : "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {status.text}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-sans text-xs font-medium text-[#1e375a]/70">
                    Validated via Next.js Route Handler (/api/contact)
                  </p>
                  <MagneticButton
                    type="submit"
                    disabled={status.state === "submitting"}
                    variant="primary"
                    cursorLabel="Send"
                    className="w-full sm:w-auto"
                  >
                    <span>
                      {status.state === "submitting" ? "Sending…" : "Send Inquiry"}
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
