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
    <article className="bg-white px-4 pt-8 pb-24 sm:px-6 md:pt-12">
      <div className="mx-auto max-w-6xl space-y-12 md:space-y-16">
        <div>
          <Link
            href="/#projects"
            className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-full glass-pill px-4 py-2 text-xs font-medium text-[#1e375a] hover:text-[#2364d2]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Featured Projects</span>
          </Link>
        </div>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassPanel
            variant={isSystems ? "systems" : "strong"}
            className={`p-6 sm:p-10 lg:p-12 ${isSystems ? "text-white" : "text-[#1e375a]"}`}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-[5px] bg-[#00abe4] px-3 py-1 font-display text-[11px] font-semibold tabular-nums text-white uppercase">
                Case Study {project.index}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-[5px] px-3 py-1 font-sans text-[11px] font-medium ${
                  isSystems
                    ? "border border-white/15 bg-[#162a47] text-[#cbd5e1]"
                    : "border border-[#1e375a]/12 bg-[#f5f9fe] text-[#1e375a]"
                }`}
              >
                {isSystems ? (
                  <Terminal className="h-3 w-3 text-[#00abe4]" />
                ) : (
                  <Layers className="h-3 w-3 text-[#2364d2]" />
                )}
                {project.category}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p
              className={`mt-2 font-display text-lg font-medium sm:text-xl ${
                isSystems ? "text-[#7dd3fc]" : "text-[#2364d2]"
              }`}
            >
              {project.tagline}
            </p>
            <p
              className={`mt-4 max-w-[58ch] text-pretty text-base leading-[1.65] sm:text-lg ${
                isSystems ? "text-[#cbd5e1]" : "text-[#1e375a]/78"
              }`}
            >
              {project.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-md px-3 py-1 font-sans text-xs font-medium ${
                    isSystems
                      ? "border border-white/15 bg-[#162a47] text-[#7dd3fc]"
                      : "border border-[#1e375a]/12 bg-[#f5f9fe] text-[#1e375a]"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.repoUrl || project.liveUrl) ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.repoUrl ? (
                  <MagneticButton href={project.repoUrl} external variant="primary" cursorLabel="GitHub">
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

        <section className="grid gap-6 md:grid-cols-2" aria-label="Problem and Solution">
          <GlassPanel variant="strong" className="p-6 sm:p-8">
            <p className="text-eyebrow font-display text-[11px] font-semibold tabular-nums text-[#00abe4] uppercase">
              01 · Problem Statement
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#1e375a]">
              Engineering Challenge
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-pretty text-sm leading-[1.65] text-[#1e375a]/78 sm:text-base">
              {project.caseStudy.problemStatement}
            </p>
          </GlassPanel>

          <GlassPanel variant="strong" className="p-6 sm:p-8">
            <p className="text-eyebrow font-display text-[11px] font-semibold tabular-nums text-[#2364d2] uppercase">
              02 · Solution
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#1e375a]">
              System Approach
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-pretty text-sm leading-[1.65] text-[#1e375a]/78 sm:text-base">
              {project.caseStudy.solution}
            </p>
          </GlassPanel>
        </section>

        <section aria-labelledby="architecture-heading">
          <GlassPanel
            variant={isSystems ? "systems" : "strong"}
            className={`p-6 sm:p-8 lg:p-10 ${isSystems ? "text-white" : "text-[#1e375a]"}`}
          >
            <div className="max-w-3xl space-y-2">
              <p
                className={`text-eyebrow font-display text-[11px] font-semibold uppercase ${
                  isSystems ? "text-[#7dd3fc]" : "text-[#00abe4]"
                }`}
              >
                03 · Architecture
              </p>
              <h2 id="architecture-heading" className="font-display text-2xl font-semibold sm:text-3xl">
                Interactive System Topology
              </h2>
              <p
                className={`max-w-[58ch] text-pretty text-sm leading-[1.65] sm:text-base ${
                  isSystems ? "text-[#cbd5e1]" : "text-[#1e375a]/78"
                }`}
              >
                {project.caseStudy.architectureSummary}
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.caseStudy.architectureNodes.map((node, index) => {
                const isActive = node.id === activeNode?.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={`tactile-press flex flex-col items-start rounded-lg border p-4 text-left ${
                      isSystems
                        ? isActive
                          ? "border-[#00abe4] bg-[#2364d2]/35"
                          : "border-white/12 bg-[#162a47] hover:border-white/30"
                        : isActive
                          ? "border-[#2364d2] bg-[#2364d2] text-white shadow-md"
                          : "border-[#1e375a]/12 bg-[#f5f9fe] text-[#1e375a] hover:border-[#00abe4]"
                    }`}
                  >
                    <span
                      className={`text-eyebrow font-display text-[11px] font-semibold tabular-nums uppercase ${
                        isSystems
                          ? "text-[#7dd3fc]"
                          : isActive
                            ? "text-white/90"
                            : "text-[#00abe4]"
                      }`}
                    >
                      Node 0{index + 1} · {node.layer}
                    </span>
                    <span className="mt-1.5 font-display text-base font-semibold">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeNode ? (
              <div
                className={`mt-5 rounded-lg border p-5 ${
                  isSystems
                    ? "border-white/12 bg-[#162a47]"
                    : "border-[#1e375a]/10 bg-[#f5f9fe]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 font-display text-sm font-semibold ${
                      isSystems ? "text-[#7dd3fc]" : "text-[#2364d2]"
                    }`}
                  >
                    <Cpu className="h-4 w-4 text-[#00abe4]" />
                    <span>{activeNode.label}</span>
                  </span>
                  <span
                    className={`font-sans text-[11px] font-medium ${
                      isSystems ? "text-[#92a4b4]" : "text-[#1e375a]/70"
                    }`}
                  >
                    {activeNode.layer}
                  </span>
                </div>
                <p
                  className={`mt-2.5 text-sm leading-[1.65] ${
                    isSystems ? "text-[#cbd5e1]" : "text-[#1e375a]/78"
                  }`}
                >
                  {activeNode.detail}
                </p>
              </div>
            ) : null}
          </GlassPanel>
        </section>

        <section className="space-y-6" aria-labelledby="implementation-heading">
          <div className="space-y-2">
            <p className="text-eyebrow font-display text-[11px] font-semibold text-[#00abe4] uppercase">
              04 · Technical Implementation
            </p>
            <h2
              id="implementation-heading"
              className="font-display text-2xl font-semibold text-[#1e375a] sm:text-3xl"
            >
              Core Modules &amp; Capabilities
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {project.caseStudy.implementationDetails.map((detail) => (
              <GlassPanel key={detail.title} className="hover-glass-lift p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-[#1e375a]">{detail.title}</h3>
                <p className="mt-2.5 text-pretty text-sm leading-[1.65] text-[#1e375a]/78">
                  {detail.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {detail.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#1e375a]/12 bg-[#f5f9fe] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#1e375a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassPanel>
            ))}
          </div>

          <GlassPanel className="p-6 sm:p-7">
            <h3 className="text-eyebrow font-display text-xs font-semibold text-[#1e375a] uppercase">
              Verified Feature Scope
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-[#1e375a]/85">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00abe4]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </section>

        <section className="space-y-6" aria-labelledby="decisions-heading">
          <div className="space-y-2">
            <p className="text-eyebrow font-display text-[11px] font-semibold text-[#00abe4] uppercase">
              05 · Key Engineering Decisions
            </p>
            <h2
              id="decisions-heading"
              className="font-display text-2xl font-semibold text-[#1e375a] sm:text-3xl"
            >
              Architectural Rationale &amp; Tradeoffs
            </h2>
          </div>

          <div className="space-y-4">
            {project.caseStudy.engineeringDecisions.map((item) => (
              <GlassPanel key={item.decision} variant="strong" className="p-6 sm:p-7">
                <div className="grid gap-4 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-4">
                    <div className="text-eyebrow inline-flex items-center gap-2 font-display text-[11px] font-semibold text-[#00abe4] uppercase">
                      <GitFork className="h-3.5 w-3.5" />
                      <span>Decision</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[#1e375a]">
                      {item.decision}
                    </h3>
                  </div>

                  <div className="space-y-1 md:col-span-4">
                    <p className="text-eyebrow font-display text-[11px] font-semibold text-[#1e375a]/65 uppercase">
                      Rationale
                    </p>
                    <p className="text-sm leading-[1.65] text-[#1e375a]/78">{item.rationale}</p>
                  </div>

                  <div className="space-y-1 md:col-span-4">
                    <p className="text-eyebrow font-display text-[11px] font-semibold text-[#1e375a]/65 uppercase">
                      Tradeoff Managed
                    </p>
                    <p className="text-sm leading-[1.65] text-[#1e375a]/78">{item.tradeoff}</p>
                  </div>
                </div>
              </GlassPanel>
            ))}
          </div>
        </section>

        <GlassPanel variant="strong" className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-eyebrow font-display text-[11px] font-semibold text-[#1e375a]/65 uppercase">
              Explore Next Case Study
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1e375a]">
              {otherProject.title}
            </h3>
            <p className="text-sm text-[#1e375a]/75">{otherProject.category}</p>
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
