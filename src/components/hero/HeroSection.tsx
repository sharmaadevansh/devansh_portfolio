"use client";

import React, { useEffect, useRef, useState } from "react";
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
              <span className="badge-trim inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-xs font-medium text-[#1e375a]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span>{SITE_CONFIG.contact.availabilityText}</span>
              </span>

              <span className="badge-trim inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 font-sans text-xs font-medium text-[#1e375a]/85">
                <span>B.Tech CSE · LPU</span>
                <span className="h-3 w-px bg-[#1e375a]/20" />
                <span className="font-semibold tabular-nums text-[#2364d2]">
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
              <p className="font-display text-lg font-semibold tracking-[0.02em] text-[#2364d2] sm:text-xl">
                {SITE_CONFIG.brand.name}
              </p>
              <p className="font-sans text-sm font-medium tracking-[0.01em] text-[#1e375a]/78">
                {SITE_CONFIG.brand.heroSubtitle}
              </p>
            </motion.div>

            <TextReveal
              as="h1"
              text={SITE_CONFIG.brand.heroHeading}
              delay={0.14}
              stagger={0.05}
              className="text-hero-display text-[#1e375a]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[50ch] text-pretty text-base leading-[1.67] text-[#1e375a]/78 sm:text-[18px]"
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
                <ChevronRight className="h-4 w-4 text-[#00abe4]" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Signature Drone.io Navy Code Block + Floating Glass Chips */}
          <div className="lg:col-span-6" data-hero-parallax>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="drone-code-surface overflow-hidden rounded-[10px] border border-[#aac3e1]/25 text-white">
                {/* Tab Bar */}
                <div className="flex items-center justify-between gap-2 overflow-x-auto border-b border-white/10 bg-[#172b47] px-4 py-2.5">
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
                              ? "bg-[#2364d2] font-semibold text-white"
                              : "text-[#92a4b4] hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                  <span className="hidden shrink-0 rounded bg-[#00abe4]/15 px-2.5 py-0.5 font-display text-[11px] font-medium tracking-[0.04em] text-[#7dd3fc] sm:inline-block">
                    {activeTab.badge}
                  </span>
                </div>

                {/* Syntax Highlighted Spec with Drone.io Line Numbers */}
                <div className="overflow-x-auto px-4 py-5 font-mono text-xs leading-[1.9] sm:px-5 sm:text-[13px]">
                  <div className="space-y-1">
                    {activeTab.lines.map((line, idx) => (
                      <div key={line.key} className="flex items-start gap-4">
                        <span
                          aria-hidden="true"
                          className="w-6 shrink-0 border-r border-white/8 pr-3 text-right tabular-nums text-[#92a4b4]"
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 break-words">
                          <span className="text-[#ed5267]">{line.key}</span>{" "}
                          <span className="text-white">{line.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Code Block Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#172b47]/80 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-3 text-xs text-[#92a4b4]">
                    <span className="inline-flex items-center gap-1.5">
                      {activeTab.id === "winipc" ? (
                        <Terminal className="h-3.5 w-3.5 text-[#00abe4]" />
                      ) : (
                        <Layers className="h-3.5 w-3.5 text-[#00abe4]" />
                      )}
                      <span>Interactive Architecture Preview</span>
                    </span>
                  </div>
                  <Link
                    href={activeTab.route}
                    className="inline-flex items-center gap-1 font-display text-xs font-semibold tracking-[0.05em] text-[#7dd3fc] uppercase hover:text-white"
                  >
                    <span>{activeTab.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Compact Liquid-Glass Verified Proof Strip */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl glass-pill p-3.5 text-center sm:p-4">
                  <p className="font-display text-xl font-semibold tabular-nums text-[#1e375a]">
                    450+
                  </p>
                  <p className="text-eyebrow mt-0.5 font-display text-[11px] font-medium text-[#1e375a]/75 uppercase">
                    LeetCode
                  </p>
                </div>

                <div className="rounded-xl glass-pill p-3.5 text-center sm:p-4">
                  <p className="font-display text-xl font-semibold tabular-nums text-[#1e375a]">
                    1490
                  </p>
                  <p className="text-eyebrow mt-0.5 font-display text-[11px] font-medium text-[#1e375a]/75 uppercase">
                    Peak Rating
                  </p>
                </div>

                <div className="rounded-xl glass-pill p-3.5 text-center sm:p-4">
                  <p className="font-display text-xl font-semibold tabular-nums text-[#2364d2]">
                    8.27
                  </p>
                  <p className="text-eyebrow mt-0.5 font-display text-[11px] font-medium text-[#1e375a]/75 uppercase">
                    B.Tech CGPA
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width E-Commerce Style Project Showcase & Shortlist Band */}
        <HeroProjectCartShowcase />

        {/* Drone.io Ecosystem / Core Stack Strip */}
        <div className="mt-14 border-t border-[#1e375a]/10 pt-8 sm:mt-16">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:justify-between">
            {ECOSYSTEM_MARKS.map((mark) => (
              <span
                key={mark}
                className="font-display text-sm font-semibold tracking-[0.08em] text-[#1e55a5]/45 uppercase sm:text-base"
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
