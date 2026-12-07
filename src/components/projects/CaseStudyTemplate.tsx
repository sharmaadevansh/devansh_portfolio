"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  GitFork,
  Layers,
  Terminal,
} from "lucide-react";
import type { ProjectConfig } from "@/config/site";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function CaseStudyTemplate({
  project,
  otherProject,
}: {
  project: ProjectConfig;
  otherProject: ProjectConfig;
}) {
  const isSystems = project.aesthetic === "systems";
  const [activeNodeId, setActiveNodeId] = useState<string>(
    project.caseStudy.architectureNodes[0]?.id ?? ""
  );

  const activeNode =
    project.caseStudy.architectureNodes.find((node) => node.id === activeNodeId) ??
    project.caseStudy.architectureNodes[0];

  return (
    <article className="px-4 pt-8 pb-24 sm:px-6 md:pt-12">
      <div className="mx-auto max-w-6xl space-y-12 md:space-y-16">
        {/* Back Breadcrumb */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full glass-pill px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Featured Projects</span>
          </Link>
        </div>

        {/* Hero Banner (Tailored per Project Aesthetic) */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassPanel
            variant={isSystems ? "systems" : "strong"}
            className={`p-6 sm:p-10 lg:p-12 ${isSystems ? "text-slate-100" : "text-slate-950"}`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
                  isSystems
                    ? "border border-sky-400/30 bg-sky-400/15 text-sky-300"
                    : "bg-blue-700 text-white"
                }`}
              >
                Case Study {project.index}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                  isSystems
                    ? "border border-slate-700 bg-slate-800/80 text-slate-300"
                    : "border border-slate-900/10 bg-white/85 text-slate-700"
                }`}
              >
                {isSystems ? (
                  <Terminal className="h-3 w-3 text-sky-400" />
                ) : (
                  <Layers className="h-3 w-3 text-blue-700" />
                )}
                {project.category}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p
              className={`mt-2 font-display text-lg font-medium sm:text-xl ${
                isSystems ? "text-sky-300" : "text-blue-700"
              }`}
            >
              {project.tagline}
            </p>
            <p
              className={`mt-4 max-w-3xl text-base leading-relaxed sm:text-lg ${
                isSystems ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {project.description}
            </p>

            {/* Tech Stack Strip */}
            <div className="mt-7 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-lg px-3 py-1 font-mono text-xs ${
                    isSystems
                      ? "border border-slate-700 bg-slate-900 text-sky-200"
                      : "border border-slate-900/10 bg-white/90 text-slate-800"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* External Actions (Rendered only when configured in site.ts) */}
            {(project.repoUrl || project.liveUrl) ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.repoUrl ? (
                  <MagneticButton
                    href={project.repoUrl}
                    external
                    variant={isSystems ? "glass" : "primary"}
                    cursorLabel="GitHub"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                ) : null}
                {project.liveUrl ? (
                  <MagneticButton href={project.liveUrl} external variant="glass" cursorLabel="Live">
                    <span>Open Deployment</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                ) : null}
              </div>
            ) : null}
          </GlassPanel>
        </motion.header>

        {/* Problem Statement & Solution */}
        <section className="grid gap-6 md:grid-cols-2" aria-label="Problem and Solution">
          <GlassPanel variant="strong" className="p-6 sm:p-8">
            <p className="text-eyebrow font-mono text-[11px] font-semibold tabular-nums text-blue-700 uppercase">
              01 · Problem Statement
            </p>
            <h2 className="mt-2 font-display text-xl font-bold tracking-[-0.015em] text-slate-950">
              Engineering Challenge
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-pretty text-sm leading-[1.62] text-slate-600 sm:text-base">
              {project.caseStudy.problemStatement}
            </p>
          </GlassPanel>

          <GlassPanel variant="strong" className="p-6 sm:p-8">
            <p className="text-eyebrow font-mono text-[11px] font-semibold tabular-nums text-emerald-700 uppercase">
              02 · Solution
            </p>
            <h2 className="mt-2 font-display text-xl font-bold tracking-[-0.015em] text-slate-950">
              System Approach
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-pretty text-sm leading-[1.62] text-slate-600 sm:text-base">
              {project.caseStudy.solution}
            </p>
          </GlassPanel>
        </section>

        {/* Interactive Architecture Diagram */}
        <section aria-labelledby="architecture-heading">
          <GlassPanel
            variant={isSystems ? "systems" : "strong"}
            className={`p-6 sm:p-8 lg:p-10 ${isSystems ? "text-slate-100" : "text-slate-950"}`}
          >
            <div className="max-w-3xl space-y-2">
              <p
                className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                  isSystems ? "text-sky-400" : "text-blue-700"
                }`}
              >
                03 · Architecture
              </p>
              <h2 id="architecture-heading" className="font-display text-2xl font-bold sm:text-3xl">
                Interactive System Topology
              </h2>
              <p className={`text-sm leading-relaxed sm:text-base ${isSystems ? "text-slate-300" : "text-slate-600"}`}>
                {project.caseStudy.architectureSummary}
              </p>
            </div>

            {/* Interactive Connected Nodes */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.caseStudy.architectureNodes.map((node, index) => {
                const isActive = node.id === activeNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`tactile-press flex flex-col items-start rounded-2xl border p-4 text-left ${
                      isSystems
                        ? isActive
                          ? "border-sky-400 bg-sky-500/15"
                          : "border-slate-700/80 bg-slate-900/70 hover:border-slate-500"
                        : isActive
                          ? "border-blue-700 bg-blue-700 text-white shadow-md"
                          : "border-slate-900/10 bg-white/85 text-slate-900 hover:border-blue-700/35"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                        isSystems
                          ? "text-sky-300"
                          : isActive
                            ? "text-blue-100"
                            : "text-blue-700"
                      }`}
                    >
                      Node 0{index + 1} · {node.layer}
                    </span>
                    <span className="mt-1.5 font-display text-base font-bold">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeNode ? (
              <div
                className={`mt-5 rounded-2xl border p-5 ${
                  isSystems
                    ? "border-slate-700/80 bg-slate-950/75"
                    : "border-slate-900/10 bg-white/85"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 font-mono text-xs font-semibold ${
                      isSystems ? "text-sky-300" : "text-blue-700"
                    }`}
                  >
                    <Cpu className="h-4 w-4" />
                    <span>{activeNode.label}</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isSystems ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {activeNode.layer}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    isSystems ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {activeNode.detail}
                </p>
              </div>
            ) : null}
          </GlassPanel>
        </section>

        {/* Technical Implementation & Highlights */}
        <section className="space-y-6" aria-labelledby="implementation-heading">
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
              04 · Technical Implementation
            </p>
            <h2
              id="implementation-heading"
              className="font-display text-2xl font-bold text-slate-950 sm:text-3xl"
            >
              Core Modules &amp; Capabilities
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {project.caseStudy.implementationDetails.map((detail) => (
              <GlassPanel key={detail.title} className="hover-glass-lift p-6 sm:p-7">
                <h3 className="font-display text-lg font-bold text-slate-950">{detail.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {detail.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {detail.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-900/10 bg-white/85 px-2.5 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassPanel>
            ))}
          </div>

          {/* Complete Technical Highlights Checklist */}
          <GlassPanel className="p-6 sm:p-7">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-600 uppercase">
              Verified Feature Scope
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </section>

        {/* Key Engineering Decisions */}
        <section className="space-y-6" aria-labelledby="decisions-heading">
          <div className="space-y-2">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
              05 · Key Engineering Decisions
            </p>
            <h2
              id="decisions-heading"
              className="font-display text-2xl font-bold text-slate-950 sm:text-3xl"
            >
              Architectural Rationale &amp; Tradeoffs
            </h2>
          </div>

          <div className="space-y-4">
            {project.caseStudy.engineeringDecisions.map((item) => (
              <GlassPanel key={item.decision} variant="strong" className="p-6 sm:p-7">
                <div className="grid gap-4 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-4">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] text-blue-700 uppercase">
                      <GitFork className="h-3.5 w-3.5" />
                      <span>Decision</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950">
                      {item.decision}
                    </h3>
                  </div>

                  <div className="space-y-1 md:col-span-4">
                    <p className="font-mono text-[11px] font-semibold text-slate-600 uppercase">
                      Rationale
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">{item.rationale}</p>
                  </div>

                  <div className="space-y-1 md:col-span-4">
                    <p className="font-mono text-[11px] font-semibold text-slate-600 uppercase">
                      Tradeoff Managed
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">{item.tradeoff}</p>
                  </div>
                </div>
              </GlassPanel>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <GlassPanel variant="strong" className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-mono text-[11px] text-slate-600 uppercase">
              Explore Next Case Study
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-950">
              {otherProject.title}
            </h3>
            <p className="text-sm text-slate-600">{otherProject.category}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <MagneticButton href={`/projects/${otherProject.slug}`} variant="primary" cursorLabel="Next">
              <span>View {otherProject.title}</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/#contact" variant="glass" cursorLabel="Discuss">
              <span>Discuss Work</span>
            </MagneticButton>
          </div>
        </GlassPanel>
      </div>
    </article>
  );
}
