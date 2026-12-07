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
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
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

        {/* 6 Services Grid */}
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
                    <span className="font-mono text-xs font-semibold text-blue-700">
                      {service.index}
                    </span>
                    <span className="rounded-full border border-slate-900/10 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] text-slate-600">
                      Custom Build
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-lg font-bold text-slate-950 sm:text-xl">
                    {service.title}
                  </h4>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-900/8 pt-4">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-center gap-2 font-mono text-xs text-slate-700"
                      >
                        <Check className="h-3.5 w-3.5 text-blue-700" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleSelectService(service.title)}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-slate-900/12 bg-white/85 px-4 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-blue-700/35 hover:bg-blue-700 hover:text-white"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>

        {/* Dual-Audience Recruiter & Client CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <GlassPanel variant="strong" className="p-6 sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2 lg:col-span-8">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Hiring or Launching a Product?</span>
                </div>
                <h4 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                  Ready to contribute to engineering teams or ship your next web application.
                </h4>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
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
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  );
}
