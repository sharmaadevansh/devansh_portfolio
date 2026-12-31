import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const { contact, brand, navigation, projects } = SITE_CONFIG;

  const externalChannels = [
    { label: "WhatsApp", href: contact.whatsappUrl },
    { label: "Instagram", href: contact.instagram },
    { label: "Email", href: contact.email ? `mailto:${contact.email}` : "" },
    { label: "GitHub", href: contact.github },
  ];

  return (
    <footer className="relative mt-auto border-t border-[#1c120b]/12 bg-gradient-to-b from-white via-[#fff5ea]/75 to-[#ffdcb5]/50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="space-y-3 md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1c120b] font-display text-sm font-bold text-white">
                {brand.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold tracking-[0.06em] text-[#1c120b] uppercase">
                  {brand.name}
                </p>
                <p className="font-sans text-xs font-medium text-[#1c120b]/75">{brand.heroSubtitle}</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-[1.65] text-[#1c120b]/75">
              {brand.heroSupporting}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6">
            <div className="space-y-3">
              <p className="text-eyebrow font-display text-xs font-semibold text-[#1c120b] uppercase">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#1c120b]/75 transition-colors hover:text-[#d94f00]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-eyebrow font-display text-xs font-semibold text-[#1c120b] uppercase">
                Case Studies
              </p>
              <ul className="space-y-2.5 text-sm">
                {projects.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="text-[#1c120b]/75 transition-colors hover:text-[#d94f00]"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-eyebrow font-display text-xs font-semibold text-[#1c120b] uppercase">
                Profiles
              </p>
              <ul className="space-y-2.5 text-sm">
                {externalChannels.map((channel) => (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.label === "Email" ? undefined : "_blank"}
                        rel={channel.label === "Email" ? undefined : "noopener noreferrer"}
                        className="text-[#1c120b]/75 transition-colors hover:text-[#d94f00]"
                      >
                        {channel.label}
                      </a>
                    ) : (
                      <Link
                        href="/#contact"
                        className="inline-flex items-center gap-1.5 text-[#1c120b]/70 transition-colors hover:text-[#1c120b]"
                        title="Add link in src/config/site.ts"
                      >
                        <span>{channel.label}</span>
                        <span className="rounded bg-[#1c120b]/8 px-1.5 py-0.5 font-sans text-[11px] font-medium text-[#1c120b]/75">
                          pending
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex md:col-span-2 md:justify-end">
            <a
              href="#top"
              className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-white px-4 py-2 font-display text-xs font-semibold tracking-[0.06em] text-[#1c120b] uppercase shadow-[0_14px_30px_-14px_rgba(28,18,11,0.2)] ring-1 ring-[#1c120b]/12 hover:text-[#d94f00]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#ff6b00]" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#1c120b]/12 pt-6 text-xs text-[#1c120b]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{brand.name} · B.Tech Computer Science &amp; Engineering, Lovely Professional University</p>
          <p className="font-sans text-xs font-medium">Next.js App Router · Tailwind CSS · Motion · GSAP · Lenis</p>
        </div>
      </div>
    </footer>
  );
}
