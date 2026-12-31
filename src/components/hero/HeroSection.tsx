"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronRight, Layers, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DroneHeroHorizon } from "@/components/ui/DroneHorizonBg";
import { InteractiveLightField } from "@/components/hero/InteractiveLightField";
import { HeroProjectCartShowcase } from "@/components/projects/HeroProjectCartShowcase";

gsap.registerPlugin(ScrollTrigger);

const HERO_TABS = [
  {
    id: "profile",
    label: "devansh.config.ts",
    badge: "Portfolio Spec",
    lines: [
      { key: "engineer:", value: '"Devansh Sharma"' },
      { key: "degree:", value: '"B.Tech CSE · Lovely Professional University"' },
      { key: "cgpa:", value: "8.27" },
      { key: "focus:", value: '["Full-Stack Web", "Systems (Win32)", "DSA"]' },
      { key: "leetcode:", value: '{ solved: "450+", peakRating: 1490 }' },
      { key: "status:", value: '"Open to Internships & Freelance"' },
    ],
    route: "/#about",
    cta: "Explore Philosophy",
  },
  {
    id: "devtrack",
    label: "devtrack-ai.yml",
    badge: "Project 01 · SaaS",
    lines: [
      { key: "project:", value: '"DevTrack.AI"' },
      { key: "category:", value: '"Full-Stack Analytics Dashboard"' },
      { key: "platforms:", value: '["GitHub", "LeetCode", "Codeforces", "CodeChef", "GfG"]' },
      { key: "frontend:", value: '["React.js", "Vite", "Context API", "Recharts"]' },
      { key: "backend:", value: '["Express.js", "MongoDB", "REST APIs", "Axios"]' },
    ],
    route: "/projects/devtrack-ai",
    cta: "Read DevTrack.AI Case Study",
  },
  {
    id: "winipc",
    label: "win32-ipc.cpp",
    badge: "Project 02 · Systems",
    lines: [
      { key: "framework:", value: '"Windows IPC Framework"' },
      { key: "channels:", value: '["Named Pipes", "Mailslots", "Shared Memory"]' },
      { key: "server:", value: '"Winsock2 HTTP + REST Router (dashboard.html)"' },
      { key: "security:", value: '["32-char Token Auth", "XOR Cipher", "Audit Log"]' },
      { key: "concurrency:", value: '"InterlockedCompareExchange Spinlock"' },
    ],
    route: "/projects/windows-ipc-framework",
    cta: "Inspect Windows IPC Architecture",
  },
  {
    id: "linkforge",
    label: "linkforge.ts",
    badge: "Project 03 · Caching",
    lines: [
      { key: "platform:", value: '"LinkForge URL Shortener & Analytics"' },
      { key: "monorepo:", value: '["apps/web (Next 14)", "apps/api", "apps/worker"]' },
      { key: "caching:", value: '"Redis (ioredis) + In-Memory TTL Fallback"' },
      { key: "database:", value: '"MongoDB Atlas + Base62 Collision Retry"' },
      { key: "observability:", value: '["Pino Logs", "Prometheus /metrics", "Zod"]' },
    ],
    route: "/projects/linkforge",
    cta: "Explore LinkForge Architecture",
  },
] as const;

const ECOSYSTEM_MARKS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "C++ · Win32",
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTabId, setActiveTabId] = useState<string>("profile");
  const activeTab = HERO_TABS.find((t) => t.id === activeTabId) ?? HERO_TABS[0];

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const card = root.querySelector("[data-hero-parallax]");
      if (!card) return;
      gsap.to(card, {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate overflow-hidden px-4 pt-10 pb-14 sm:px-6 md:pt-16 md:pb-20"
    >
      {/* Signature Drone.io Atmospheric Ice Horizon + Interactive Node Field */}
      <DroneHeroHorizon />
      <InteractiveLightField />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (Drone.io intro__content style) */}
          <div className="space-y-6 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="badge-trim inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-xs font-medium text-[#1c120b]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span>{SITE_CONFIG.contact.availabilityText}</span>
              </span>

              <span className="badge-trim inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 font-sans text-xs font-medium text-[#1c120b]/85">
                <span>B.Tech CSE · LPU</span>
                <span className="h-3 w-px bg-[#1c120b]/20" />
                <span className="font-semibold tabular-nums text-[#d94f00]">
                  CGPA {SITE_CONFIG.education.cgpa}
                </span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1"
            >
              <p className="font-display text-lg font-semibold tracking-[0.02em] text-[#d94f00] sm:text-xl">
                {SITE_CONFIG.brand.name}
              </p>
              <p className="font-sans text-sm font-medium tracking-[0.01em] text-[#1c120b]/78">
                {SITE_CONFIG.brand.heroSubtitle}
              </p>
            </motion.div>

            <TextReveal
              as="h1"
              text={SITE_CONFIG.brand.heroHeading}
              delay={0.14}
              stagger={0.05}
              className="text-hero-display text-[#1c120b]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[50ch] text-pretty text-base leading-[1.67] text-[#1c120b]/78 sm:text-[18px]"
            >
              {SITE_CONFIG.brand.heroSupporting}
            </motion.p>

            {/* Drone.io Dual CTA Layout */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton
                href="/#projects"
                variant="primary"
                cursorLabel="Explore"
                className="w-full sm:w-auto"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href="/#contact"
                variant="ghost"
                cursorLabel="Collaborate"
                className="w-full sm:w-auto"
              >
                <span>Let&apos;s Collaborate</span>
                <ChevronRight className="h-4 w-4 text-[#d94f00]" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Framed Portrait Showcase + Compact Proof Strip */}
          <div className="lg:col-span-6" data-hero-parallax>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[460px] space-y-4 lg:ml-auto lg:mr-0"
            >
              <div className="relative">
                {/* Creative Orange Studio Offset Frame Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full rounded-[16px] bg-gradient-to-br from-[#ff9f1c]/25 via-[#ff6b00]/20 to-[#d94f00]/15 sm:-right-3.5 sm:-bottom-3.5"
                />

                <div className="relative overflow-hidden rounded-[14px] border-[1.5px] border-[#1c120b]/15 bg-white shadow-[0_28px_65px_-16px_rgba(230,120,20,0.28)]">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#ff6b00] via-[#ff9f1c] to-[#d94f00]" />

                  <div className="relative aspect-square w-full overflow-hidden bg-[#eaeaea]">
                    <Image
                      src="/devansh-portrait.jpg"
                      alt="Devansh Sharma — Full-Stack Developer and Systems Programming Enthusiast"
                      fill
                      priority
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 460px, 460px"
                      className="object-cover object-[50%_18%]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1c120b]/10 bg-[#fffaf3] px-4 py-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#1c120b]">
                        {SITE_CONFIG.brand.name}
                      </p>
                      <p className="text-xs text-[#1c120b]/70">
                        {SITE_CONFIG.education.institution}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff6b00]/30 bg-white px-3 py-1 text-[11px] font-semibold text-[#d94f00]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b00]" />
                      <span>Full-Stack · Systems</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Liquid-Glass Verified Proof Strip */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl glass-pill p-3.5 text-center sm:p-4">
                  <p className="font-display text-xl font-semibold tabular-nums text-[#1c120b]">
                    450+
                  </p>
                  <p className="text-eyebrow mt-0.5 font-display text-[11px] font-medium text-[#1c120b]/75 uppercase">
                    LeetCode
                  </p>
                </div>

                <div className="rounded-xl glass-pill p-3.5 text-center sm:p-4">
                  <p className="font-display text-xl font-semibold tabular-nums text-[#1c120b]">
                    1490
                  </p>
                  <p className="text-eyebrow mt-0.5 font-display text-[11px] font-medium text-[#1c120b]/75 uppercase">
                    Peak Rating
                  </p>
                </div>

                <div className="rounded-xl glass-pill p-3.5 text-center sm:p-4">
                  <p className="font-display text-xl font-semibold tabular-nums text-[#d94f00]">
                    8.27
                  </p>
                  <p className="text-eyebrow mt-0.5 font-display text-[11px] font-medium text-[#1c120b]/75 uppercase">
                    B.Tech CGPA
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width E-Commerce Style Project Showcase & Shortlist Band */}
        <HeroProjectCartShowcase />

        {/* Repositioned Interactive Architecture Terminal Band */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 border-t border-[#1c120b]/10 pt-10 sm:mt-16"
          aria-labelledby="hero-terminal-heading"
        >
          <div className="mx-auto max-w-5xl space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#1c120b] uppercase">
                  <Terminal className="h-3.5 w-3.5 text-[#ff6b00]" />
                  <span>Live Engineering Spec</span>
                </div>
                <h2
                  id="hero-terminal-heading"
                  className="font-display text-xl font-semibold tracking-[-0.015em] text-[#1c120b] sm:text-2xl"
                >
                  Interactive Architecture Terminal
                </h2>
              </div>
              <p className="max-w-[44ch] text-xs leading-[1.55] text-[#1c120b]/70 sm:text-sm">
                Switch files below to inspect profile metadata and core system architectures.
              </p>
            </div>

            <div className="drone-code-surface overflow-hidden rounded-[10px] border border-[#ffb366]/25 text-white">
              {/* Tab Bar */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto border-b border-white/10 bg-[#271910] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  {HERO_TABS.map((tab) => {
                    const active = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTabId(tab.id)}
                        className={`tactile-press min-h-[36px] shrink-0 rounded-md px-3 py-1 font-sans text-xs transition-colors ${
                          active
                            ? "bg-[#ff6b00] font-semibold text-white"
                            : "text-[#c4b5a5] hover:bg-white/8 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden shrink-0 rounded bg-[#ff8c1a]/20 px-2.5 py-0.5 font-display text-[11px] font-medium tracking-[0.04em] text-[#ffb347] sm:inline-block">
                  {activeTab.badge}
                </span>
              </div>

              {/* Syntax Highlighted Spec with Warm Line Numbers */}
              <div className="overflow-x-auto px-4 py-5 font-mono text-xs leading-[1.9] sm:px-5 sm:text-[13px]">
                <div className="space-y-1">
                  {activeTab.lines.map((line, idx) => (
                    <div key={line.key} className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="w-6 shrink-0 border-r border-white/10 pr-3 text-right tabular-nums text-[#a8988a]"
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0 break-words">
                        <span className="text-[#ff7b54]">{line.key}</span>{" "}
                        <span className="text-[#fffaf5]">{line.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Block Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#271910]/85 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3 text-xs text-[#c4b5a5]">
                  <span className="inline-flex items-center gap-1.5">
                    {activeTab.id === "winipc" ? (
                      <Terminal className="h-3.5 w-3.5 text-[#ff8c1a]" />
                    ) : (
                      <Layers className="h-3.5 w-3.5 text-[#ff8c1a]" />
                    )}
                    <span>Interactive Architecture Preview</span>
                  </span>
                </div>
                <Link
                  href={activeTab.route}
                  className="inline-flex items-center gap-1 font-display text-xs font-semibold tracking-[0.05em] text-[#ffb347] uppercase hover:text-white"
                >
                  <span>{activeTab.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Creative Stack Ecosystem Strip */}
        <div className="mt-14 border-t border-[#1c120b]/10 pt-8 sm:mt-16">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-between">
            {ECOSYSTEM_MARKS.map((mark) => (
              <span
                key={mark}
                className="font-display text-sm font-semibold tracking-[0.08em] text-[#d94f00]/55 uppercase sm:text-base"
              >
                {mark}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
