"use client";

import React from "react";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";

function PillarEmblem({ id }: { id: string }) {
  if (id === "web-dev") {
    return (
      <svg viewBox="0 0 88 76" aria-hidden="true" className="h-20 w-24">
        <rect x="10" y="14" width="68" height="48" rx="8" fill="#ffe8cc" />
        <rect x="16" y="20" width="56" height="36" rx="6" fill="#ffffff" stroke="#1c120b" strokeWidth="2" />
        <path d="M16 30 H72" stroke="#ffd8a8" strokeWidth="2" />
        <circle cx="23" cy="25" r="2" fill="#ff7b54" />
        <circle cx="30" cy="25" r="2" fill="#ff6b00" />
        <rect x="24" y="36" width="22" height="12" rx="3" fill="#ff6b00" opacity="0.92" />
        <rect x="50" y="36" width="14" height="5" rx="2" fill="#1c120b" opacity="0.25" />
        <rect x="50" y="44" width="14" height="4" rx="2" fill="#d94f00" opacity="0.6" />
      </svg>
    );
  }

  if (id === "systems") {
    return (
      <svg viewBox="0 0 88 76" aria-hidden="true" className="h-20 w-24">
        <polygon points="44,8 74,24 44,40 14,24" fill="#ff8c1a" opacity="0.92" />
        <polygon points="14,34 44,50 74,34 74,44 44,60 14,44" fill="#d94f00" opacity="0.88" />
        <polygon points="14,46 44,62 74,46 74,54 44,70 14,54" fill="#1c120b" opacity="0.92" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 76" aria-hidden="true" className="h-20 w-24">
      <circle cx="24" cy="48" r="10" fill="#ffd8a8" stroke="#1c120b" strokeWidth="2" />
      <circle cx="64" cy="48" r="10" fill="#ffd8a8" stroke="#1c120b" strokeWidth="2" />
      <circle cx="44" cy="20" r="12" fill="#ff6b00" />
      <path d="M35 28 L27 39 M53 28 L61 39 M34 48 H54" stroke="#d94f00" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const PHILOSOPHY_LINES = [
  { key: "engineer:", value: '"Devansh Sharma"' },
  { key: "institution:", value: '"Lovely Professional University"' },
  { key: "program:", value: '"B.Tech Computer Science & Engineering"' },
  { key: "cgpa:", value: "8.27" },
  { key: "abstractions:", value: '["React / Next.js", "Express / MongoDB", "Win32 C++"]' },
  { key: "practice:", value: '"450+ LeetCode · Peak 1490"' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="About & Philosophy"
          title="Understanding Software Across Every Abstraction Layer."
          description="From modern browser applications and REST backends down to Win32 memory primitives and synchronization."
        />

        {/* Drone.io Split Section: Narrative + Deep Navy Spec Block */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-6"
          >
            <h3 id="about-heading" className="sr-only">
              Development Philosophy
            </h3>
            <div className="max-w-[54ch] space-y-5 text-pretty text-base leading-[1.7] text-[#1c120b]/78 sm:text-[18px]">
              {SITE_CONFIG.brand.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton href="/#projects" variant="primary" cursorLabel="Explore">
                <span>View Case Studies</span>
              </MagneticButton>
              <div className="inline-flex min-h-[46px] items-center gap-2.5 rounded-[6px] border border-[#1c120b]/12 bg-[#fff7ed] px-4 py-2 font-sans text-xs font-medium text-[#1c120b]">
                <GraduationCap className="h-4 w-4 text-[#ff6b00]" />
                <span>
                  LPU · <strong className="tabular-nums text-[#d94f00]">{SITE_CONFIG.education.cgpa} CGPA</strong>
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="drone-code-surface overflow-hidden rounded-[10px] border border-[#ffb366]/25 text-white">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#271910] px-5 py-3">
                <span className="font-sans text-xs font-semibold text-white">
                  engineering_profile.yml
                </span>
                <span className="font-sans text-[11px] font-medium text-[#ffb347]">
                  2024 – Present
                </span>
              </div>
              <div className="overflow-x-auto px-5 py-6 font-mono text-xs leading-[1.9] sm:text-[13px]">
                <div className="space-y-1.5">
                  {PHILOSOPHY_LINES.map((line, idx) => (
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
            </div>
          </motion.div>
        </div>

        {/* Creative 3-Column Feature Pillars */}
        <div className="mt-20 grid gap-10 border-t border-[#1c120b]/10 pt-16 md:grid-cols-3 md:gap-8">
          {SITE_CONFIG.interests.map((interest, idx) => (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-4"
            >
              <PillarEmblem id={interest.id} />

              <div className="space-y-1.5">
                <p className="text-eyebrow font-display text-[11px] font-semibold tabular-nums text-[#d94f00] uppercase">
                  {interest.index} · {interest.subtitle}
                </p>
                <h4 className="font-display text-2xl font-medium text-[#1c120b]">
                  {interest.title}
                </h4>
              </div>

              <p className="max-w-[36ch] text-pretty text-base leading-[1.7] text-[#1c120b]/75">
                {interest.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {interest.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#1c120b]/12 bg-[#fff7ed] px-2.5 py-1 font-sans text-xs font-medium text-[#1c120b]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
