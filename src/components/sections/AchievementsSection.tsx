"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Code, Trophy } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";

gsap.registerPlugin(ScrollTrigger);

function AnimatedStatValue({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(target);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(
        counter,
        { value: 0 },
        {
          value: target,
          duration: 1.35,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            setDisplay(Math.round(counter.value));
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [target]);

  return (
    <span ref={elRef} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

const ACHIEVEMENT_ICONS = {
  "leetcode-solved": Code,
  "peak-rating": Trophy,
  "debate-runner-up": Award,
} as const;

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          eyebrow="Achievements"
          title="Algorithmic Practice & Competitive Recognition."
          description="Consistent problem solving backed by verifiable contest ratings and campus communication honors."
        />

        <h3 id="achievements-heading" className="sr-only">
          Key Achievements
        </h3>

        <div className="grid gap-6 md:grid-cols-3">
          {SITE_CONFIG.achievements.map((item, idx) => {
            const Icon =
              ACHIEVEMENT_ICONS[item.id as keyof typeof ACHIEVEMENT_ICONS] ?? Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassPanel variant="strong" className="hover-glass-lift flex h-full flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-md border border-[#1e375a]/12 bg-[#f5f9fe] px-3 py-1 font-sans text-[11px] font-semibold text-[#1e375a]">
                        {item.tag}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00abe4]/12 text-[#00abe4]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-7 font-display text-4xl font-semibold tracking-tight text-[#1e375a] sm:text-5xl">
                      {item.value !== null ? (
                        <AnimatedStatValue
                          target={item.value}
                          suffix={"suffix" in item ? item.suffix : ""}
                        />
                      ) : (
                        <span className="text-[#2364d2]">
                          {"displayText" in item ? item.displayText : ""}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-lg font-medium text-[#1e375a]">
                      {item.label}
                    </h4>
                  </div>

                  <p className="mt-4 border-t border-[#1e375a]/10 pt-4 text-pretty text-sm leading-[1.6] text-[#1e375a]/75">
                    {item.detail}
                  </p>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
