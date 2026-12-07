"use client";

import React from "react";
import { motion } from "motion/react";
import { BookOpenCheck, GraduationCap, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { DroneWaveBand } from "@/components/ui/DroneHorizonBg";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative isolate scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 md:py-28"
    >
      <DroneWaveBand flip />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          index="05"
          eyebrow="Education & Training"
          title="Academic Track, Training & Certifications."
          description="Undergraduate Computer Science grounding paired with focused React.js training and core programming credentials."
        />

        <h3 id="credentials-heading" className="sr-only">
          Education, Summer Training, and Certificates
        </h3>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <GlassPanel variant="strong" className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00abe4]/12 text-[#00abe4]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-md border border-[#1e375a]/12 bg-[#f5f9fe] px-3 py-1 font-sans text-[11px] font-medium tabular-nums text-[#1e375a]">
                    {SITE_CONFIG.education.duration}
                  </span>
                </div>

                <div>
                  <p className="text-eyebrow font-display text-[11px] font-semibold text-[#00abe4] uppercase">
                    Undergraduate Degree
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-semibold text-[#1e375a] sm:text-2xl">
                    {SITE_CONFIG.education.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#1e375a]/75">
                    {SITE_CONFIG.education.institution}
                  </p>
                </div>

                <div className="inline-flex items-baseline gap-2.5 rounded-lg border border-[#1e375a]/12 bg-[#f5f9fe] px-4 py-3">
                  <span className="font-display text-xs font-medium text-[#1e375a]/70 uppercase">CGPA</span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-[#2364d2]">
                    {SITE_CONFIG.education.cgpa}
                  </span>
                </div>
              </div>

              <div className="mt-8 rounded-lg border border-[#1e375a]/10 bg-[#f5f9fe] p-5">
                <div className="text-eyebrow flex items-center gap-2 font-display text-[11px] font-semibold text-[#1e375a]/75 uppercase">
                  <BookOpenCheck className="h-3.5 w-3.5 text-[#00abe4]" />
                  <span>Summer Training</span>
                </div>
                <p className="mt-2 font-display text-base font-semibold text-[#1e375a]">
                  {SITE_CONFIG.training.title}
                </p>
                <p className="text-xs font-medium text-[#2364d2]">
                  {SITE_CONFIG.training.provider}
                </p>
                <p className="mt-2 text-pretty text-xs leading-[1.6] text-[#1e375a]/75">
                  {SITE_CONFIG.training.focus}
                </p>
              </div>
            </GlassPanel>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {SITE_CONFIG.certificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassPanel className="hover-glass-lift flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-eyebrow rounded-md border border-[#1e375a]/12 bg-[#f5f9fe] px-2.5 py-1 font-display text-[11px] font-medium text-[#1e375a] uppercase">
                        {cert.domain}
                      </span>
                      <ShieldCheck className="h-4 w-4 text-[#00abe4]" />
                    </div>

                    <h4 className="mt-5 font-display text-lg font-medium leading-snug text-[#1e375a]">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1e375a]/10 pt-4 font-sans text-xs text-[#1e375a]/70">
                    <span>Issued by</span>
                    <span className="font-semibold text-[#1e375a]">{cert.issuer}</span>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
