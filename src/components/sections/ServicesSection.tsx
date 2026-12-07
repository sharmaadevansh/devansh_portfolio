"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Briefcase, Check, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ServicesSection() {
  const handleSelectService = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:select-service", { detail: serviceTitle })
    );
    const reducedOrCoarse =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    if (reducedOrCoarse) {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.dispatchEvent(new CustomEvent("portfolio:scroll-to", { detail: "#contact" }));
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          eyebrow="Freelance & Collaboration"
          title="Engineering Web Products Built for Clarity & Speed."
          description="Available for selective freelance web engagements alongside software engineering internship and placement opportunities."
        />

        <h3 id="services-heading" className="sr-only">
          Freelance Web Development Services
        </h3>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SITE_CONFIG.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <GlassPanel className="hover-glass-lift flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xs font-semibold tabular-nums text-[#00abe4]">
                      {service.index}
                    </span>
                    <span className="rounded-md border border-[#1e375a]/12 bg-[#f5f9fe] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#1e375a]">
                      Custom Build
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-lg font-medium text-[#1e375a] sm:text-xl">
                    {service.title}
                  </h4>

                  <p className="mt-2.5 text-pretty text-sm leading-[1.6] text-[#1e375a]/75">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#1e375a]/10 pt-4">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-center gap-2 font-sans text-xs font-medium text-[#1e375a]/85"
                      >
                        <Check className="h-3.5 w-3.5 text-[#00abe4]" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectService(service.title)}
                    className="tactile-press inline-flex min-h-[44px] w-full items-center justify-between rounded-[6px] border border-[#1e375a]/15 bg-[#f5f9fe] px-4 py-2.5 font-display text-xs font-semibold tracking-[0.04em] text-[#1e375a] uppercase hover:border-[#00abe4] hover:bg-[#00abe4] hover:text-white"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>

        {/* Drone.io-style Navy Conversion Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <div className="drone-code-surface overflow-hidden rounded-[10px] border border-[#aac3e1]/25 p-6 text-white sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2.5 lg:col-span-8">
                <div className="text-eyebrow inline-flex items-center gap-2 font-display text-[11px] font-semibold text-[#7dd3fc] uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-[#00abe4]" />
                  <span>Hiring or Launching a Product?</span>
                </div>
                <h4 className="font-display text-2xl font-medium text-white sm:text-3xl">
                  Ready to contribute to engineering teams or ship your next web application.
                </h4>
                <p className="max-w-[56ch] text-pretty text-sm leading-[1.65] text-[#cbd5e1] sm:text-base">
                  Whether you are evaluating candidates for software engineering internships and placements or scoping a React, Next.js, or full-stack web build, let&apos;s connect directly.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <MagneticButton
                  href="/#contact"
                  variant="primary"
                  cursorLabel="Start"
                  className="w-full sm:w-auto"
                >
                  <Briefcase className="h-4 w-4" />
                  <span>Start a Project or Interview</span>
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
