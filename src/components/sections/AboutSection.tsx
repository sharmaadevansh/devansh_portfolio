"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Braces, Cpu, Globe2, GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = {
  "web-dev": Globe2,
  systems: Cpu,
  dsa: Braces,
} as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-about-card]");
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 20 + index * 12 },
          {
            y: -(8 + index * 6),
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "bottom 20%",
              scrub: 0.7,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="About & Philosophy"
          title="Understanding Software Across Every Abstraction Layer."
          description="From responsive browser interfaces and REST backends down to Win32 memory primitives and synchronization."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky Editorial Introduction */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassPanel variant="strong" className="p-6 sm:p-8">
                <h3 id="about-heading" className="sr-only">
                  Development Philosophy
                </h3>
                <div className="max-w-[54ch] space-y-4 text-pretty text-base leading-[1.65] text-slate-700 sm:text-[17px]">
                  {SITE_CONFIG.brand.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-900/8 pt-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-900/8 bg-white/75 p-3.5">
                    <div className="text-eyebrow flex items-center gap-2 font-mono text-[11px] text-slate-600 uppercase">
                      <GraduationCap className="h-3.5 w-3.5 text-blue-700" />
                      <span>Education</span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-950">
                      B.Tech CSE · LPU
                    </p>
                    <p className="text-xs text-slate-600">{SITE_CONFIG.education.duration}</p>
                  </div>

                  <div className="rounded-xl border border-slate-900/8 bg-white/75 p-3.5">
                    <p className="text-eyebrow font-mono text-[11px] text-slate-600 uppercase">
                      Academic Standing
                    </p>
                    <p className="mt-1.5 font-display text-xl font-extrabold tabular-nums text-blue-700">
                      {SITE_CONFIG.education.cgpa} CGPA
                    </p>
                    <p className="text-xs text-slate-600">Lovely Professional University</p>
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          </div>

          {/* Asymmetric Engineering Pillars */}
          <div className="space-y-5 lg:col-span-7">
            {SITE_CONFIG.interests.map((interest, idx) => {
              const Icon = PILLAR_ICONS[interest.id as keyof typeof PILLAR_ICONS] ?? Globe2;
              const asymmetricOffset =
                idx === 1 ? "lg:ml-10" : idx === 2 ? "lg:ml-4" : "lg:mr-6";

              return (
                <motion.div
                  key={interest.id}
                  data-about-card
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={asymmetricOffset}
                >
                  <GlassPanel className="hover-glass-lift p-6 sm:p-7" cursorLabel="Focus Area">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-700/18 bg-blue-700/8 text-blue-700">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-eyebrow flex items-center gap-2 font-mono text-[11px] font-medium text-slate-600 uppercase">
                            <span className="tabular-nums text-blue-700">{interest.index}</span>
                            <span>/</span>
                            <span>{interest.subtitle}</span>
                          </div>
                          <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-slate-950 sm:text-xl">
                            {interest.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 max-w-[54ch] text-pretty text-sm leading-[1.6] text-slate-600 sm:text-base">
                      {interest.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {interest.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-slate-900/10 bg-white/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassPanel>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
