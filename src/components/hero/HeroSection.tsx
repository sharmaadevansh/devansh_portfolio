"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight, Cpu, Layers, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { TextReveal } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { InteractiveLightField } from "@/components/hero/InteractiveLightField";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const stack = root.querySelector("[data-hero-stack]");
      if (!stack) return;
      gsap.to(stack, {
        y: -26,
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
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-4 pt-8 pb-16 sm:px-6 md:pt-12 md:pb-24"
    >
      {/* Interactive Architectural Light Canvas */}
      <InteractiveLightField />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="space-y-7 lg:col-span-7">
            {/* Availability + Identity Capsule */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="badge-trim inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-xs font-medium text-slate-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                </span>
                <span>{SITE_CONFIG.contact.availabilityText}</span>
              </span>

              <span className="badge-trim inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 font-mono text-xs font-medium text-slate-600">
                <span>B.Tech CSE · LPU</span>
                <span className="h-3 w-px bg-slate-900/15" />
                <span className="tabular-nums text-slate-900">CGPA {SITE_CONFIG.education.cgpa}</span>
              </span>
            </motion.div>

            {/* Name & Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1.5"
            >
              <p className="font-display text-lg font-semibold tracking-[-0.015em] text-blue-700 sm:text-xl">
                {SITE_CONFIG.brand.name}
              </p>
              <p className="font-mono text-xs tracking-[0.02em] text-slate-600 sm:text-[13px]">
                {SITE_CONFIG.brand.heroSubtitle}
              </p>
            </motion.div>

            {/* Primary Display Headline */}
            <TextReveal
              as="h1"
              text={SITE_CONFIG.brand.heroHeading}
              delay={0.14}
              stagger={0.055}
              className="text-hero-display font-extrabold text-slate-950"
            />

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[54ch] text-pretty text-base leading-[1.62] text-slate-600 sm:text-lg"
            >
              {SITE_CONFIG.brand.heroSupporting}
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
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
                variant="glass"
                cursorLabel="Collaborate"
                className="w-full sm:w-auto"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowDownRight className="h-4 w-4 text-blue-700" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Layered Glass Architecture Stack */}
          <div className="lg:col-span-5" data-hero-stack>
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {/* Layer 1: Application Layer (DevTrack.AI) */}
              <Link href="/projects/devtrack-ai" className="block">
                <GlassPanel
                  variant="strong"
                  cursorLabel="Case Study"
                  className="hover-glass-lift p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-blue-700 uppercase">
                        <Layers className="h-3.5 w-3.5" />
                        Layer 01 · Full-Stack SaaS
                      </span>
                      <h2 className="font-display text-lg font-bold text-slate-950">
                        DevTrack.AI
                      </h2>
                    </div>
                    <span className="rounded-full bg-blue-700/10 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-800">
                      5 Platforms
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    Unified coding telemetry across GitHub, LeetCode, Codeforces, CodeChef &amp; GfG with Recharts analytics.
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {["React.js", "Express.js", "MongoDB", "Recharts"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-900/8 bg-white/75 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </GlassPanel>
              </Link>

              {/* Layer 2: Systems Layer (Windows IPC Framework) */}
              <Link href="/projects/windows-ipc-framework" className="block">
                <GlassPanel
                  variant="systems"
                  cursorLabel="Systems Spec"
                  className="p-5 text-slate-100 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-sky-400 uppercase">
                        <Terminal className="h-3.5 w-3.5" />
                        Layer 02 · Systems Engineering
                      </span>
                      <h2 className="font-display text-lg font-bold text-white">
                        Windows IPC Framework
                      </h2>
                    </div>
                    <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300">
                      Win32 · C++
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    Named Pipes, Shared Memory, Winsock2 HTTP server, spinlock synchronization &amp; token-authenticated REST endpoints.
                  </p>
                  <div className="mt-3.5 flex items-center justify-between border-t border-slate-700/70 pt-3 font-mono text-[11px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5 text-sky-400" />
                      Concurrency &amp; IPC Guard
                    </span>
                    <span className="text-sky-300">Inspect Architecture →</span>
                  </div>
                </GlassPanel>
              </Link>

              {/* Layer 3: Verified Proof Strip */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <GlassPanel className="p-3.5 text-center sm:p-4" interactiveSheen={false}>
                  <p className="font-display text-lg font-extrabold tracking-tight tabular-nums text-slate-950 sm:text-xl">
                    450+
                  </p>
                  <p className="text-eyebrow mt-0.5 font-mono text-[11px] text-slate-600 uppercase">
                    LeetCode
                  </p>
                </GlassPanel>

                <GlassPanel className="p-3.5 text-center sm:p-4" interactiveSheen={false}>
                  <p className="font-display text-lg font-extrabold tracking-tight tabular-nums text-slate-950 sm:text-xl">
                    1490
                  </p>
                  <p className="text-eyebrow mt-0.5 font-mono text-[11px] text-slate-600 uppercase">
                    Peak Rating
                  </p>
                </GlassPanel>

                <GlassPanel className="p-3.5 text-center sm:p-4" interactiveSheen={false}>
                  <p className="font-display text-lg font-extrabold tracking-tight tabular-nums text-blue-700 sm:text-xl">
                    8.27
                  </p>
                  <p className="text-eyebrow mt-0.5 font-mono text-[11px] text-slate-600 uppercase">
                    B.Tech CGPA
                  </p>
                </GlassPanel>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
