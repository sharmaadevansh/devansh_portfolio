"use client";

import React from "react";
import { motion } from "motion/react";
import { BookOpenCheck, GraduationCap, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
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
          {/* Education & Summer Training Column */}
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
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-700/18 bg-blue-700/8 text-blue-700">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-slate-900/10 bg-white/85 px-3 py-1 font-mono text-[11px] font-medium text-slate-700">
                    {SITE_CONFIG.education.duration}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium tracking-wider text-blue-700 uppercase">
                    Undergraduate Degree
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-bold text-slate-950 sm:text-2xl">
                    {SITE_CONFIG.education.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-600">
                    {SITE_CONFIG.education.institution}
                  </p>
                </div>

                <div className="inline-flex items-baseline gap-2.5 rounded-2xl border border-slate-900/10 bg-white/80 px-4 py-3">
                  <span className="font-mono text-xs text-slate-500 uppercase">CGPA</span>
                  <span className="font-display text-2xl font-extrabold text-slate-950">
                    {SITE_CONFIG.education.cgpa}
                  </span>
                </div>
              </div>

              {/* Summer Training Sub-Card */}
              <div className="mt-8 rounded-2xl border border-slate-900/10 bg-white/75 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  <BookOpenCheck className="h-3.5 w-3.5 text-blue-700" />
                  <span>Summer Training</span>
                </div>
                <p className="mt-2 font-display text-base font-bold text-slate-950">
                  {SITE_CONFIG.training.title}
                </p>
                <p className="text-xs font-medium text-blue-700">
                  {SITE_CONFIG.training.provider}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {SITE_CONFIG.training.focus}
                </p>
              </div>
            </GlassPanel>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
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
                      <span className="rounded-full border border-slate-900/10 bg-white/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-slate-600 uppercase">
                        {cert.domain}
                      </span>
                      <ShieldCheck className="h-4 w-4 text-blue-700" />
                    </div>

                    <h4 className="mt-5 font-display text-lg font-bold leading-snug text-slate-950">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-900/8 pt-4 font-mono text-xs text-slate-600">
                    <span>Issued by</span>
                    <span className="font-semibold text-slate-900">{cert.issuer}</span>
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
