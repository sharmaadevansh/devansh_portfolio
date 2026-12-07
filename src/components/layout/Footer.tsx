import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const { contact, brand, navigation } = SITE_CONFIG;

  const externalChannels = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    { label: "LeetCode", href: contact.leetcode },
    { label: "Email", href: contact.email ? `mailto:${contact.email}` : "" },
  ];

  return (
    <footer className="mt-auto border-t border-slate-900/8 bg-white/55 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-white font-mono text-xs font-semibold text-slate-950">
                {brand.initials}
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-950">{brand.name}</p>
                <p className="font-mono text-[11px] text-slate-600">{brand.heroSubtitle}</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              {brand.heroSupporting}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
                Navigation
              </p>
              <ul className="space-y-2 text-sm">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-600 transition-colors hover:text-blue-700"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
                Profiles
              </p>
              <ul className="space-y-2 text-sm">
                {externalChannels.map((channel) => (
                  <li key={channel.label}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target={channel.label === "Email" ? undefined : "_blank"}
                        rel={channel.label === "Email" ? undefined : "noopener noreferrer"}
                        className="text-slate-600 transition-colors hover:text-blue-700"
                      >
                        {channel.label}
                      </a>
                    ) : (
                      <Link
                        href="/#contact"
                        className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-slate-900"
                        title="Add link in src/config/site.ts"
                      >
                        <span>{channel.label}</span>
                        <span className="rounded bg-slate-900/6 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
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
              className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-full glass-pill px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-blue-700/30 hover:text-blue-700"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-900/8 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>{brand.name} · B.Tech Computer Science &amp; Engineering, Lovely Professional University</p>
          <p className="font-mono text-[11px]">Next.js App Router · Tailwind CSS · Motion · GSAP · Lenis</p>
        </div>
      </div>
    </footer>
  );
}
