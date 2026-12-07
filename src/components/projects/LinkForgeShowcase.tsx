"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Globe,
  Link2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";

const FLOW_SCENARIOS = [
  {
    id: "cache-hit",
    label: "Cache Hit → 302",
    status: "302 Found",
    detail:
      "Resolves Base62 slug directly from Redis (ioredis) or in-memory TTL cache without waiting on MongoDB, then queues click telemetry asynchronously.",
    steps: [
      "GET /:code → Express redirect router",
      "Redis / In-Memory TTL lookup: HIT",
      "HTTP 302 Location redirect dispatched",
      "Async click event pushed to @linkforge/worker",
    ],
  },
  {
    id: "cache-miss",
    label: "Cache Miss → Atlas",
    status: "302 + Warm",
    detail:
      "Falls through to MongoDB Atlas on cache miss, validates expiry status, repopulates cache with TTL clamped to expiration, and serves the redirect.",
    steps: [
      "GET /:code → Redis lookup: MISS",
      "Query MongoDB Atlas link document",
      "Populate cache (TTL clamped to expiry)",
      "Dispatch 302 + persist click asynchronously",
    ],
  },
  {
    id: "expired",
    label: "Expired → 410 Gone",
    status: "410 Gone",
    detail:
      "Respects configured link expiration timestamps and disabled states, returning explicit 410 Gone for expired slugs or 404 for unknown codes.",
    steps: [
      "GET /:code → Check slug status & expiresAt",
      "Detected expired timestamp on link record",
      "Skip redirect & return HTTP 410 Gone",
      "No spurious click analytics recorded",
    ],
  },
] as const;

const API_ENDPOINTS = [
  { method: "POST", path: "/api/v1/links", note: "Create Base62 code or custom alias (Zod validated)" },
  { method: "GET", path: "/:code", note: "Cache-first 302 redirect + async analytics event" },
  { method: "GET", path: "/api/v1/links/:id/analytics", note: "7d / 30d / 90d trends, referrers & devices" },
  { method: "GET", path: "/health/ready", note: "MongoDB Atlas & cache readiness probe" },
  { method: "GET", path: "/metrics", note: "Prometheus telemetry endpoint (prom-client)" },
] as const;

export function LinkForgeShowcase() {
  const project = SITE_CONFIG.projects[2];
  const [scenarioId, setScenarioId] = useState<string>(FLOW_SCENARIOS[0].id);
  const [subTab, setSubTab] = useState<"pipeline" | "endpoints">("pipeline");

  const activeScenario =
    FLOW_SCENARIOS.find((item) => item.id === scenarioId) ?? FLOW_SCENARIOS[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="project-linkforge-title"
    >
      <GlassPanel variant="strong" className="p-5 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative & Engineering Highlights */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[5px] bg-[#00abe4] px-3 py-1 font-display text-[11px] font-semibold tabular-nums text-white uppercase">
                  Project {project.index}
                </span>
                <span className="rounded-[5px] border border-[#1e375a]/12 bg-[#f5f9fe] px-3 py-1 font-sans text-[11px] font-medium text-[#1e375a]">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-linkforge-title"
                className="font-display text-2xl font-semibold tracking-[-0.015em] text-[#1e375a] sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="text-pretty text-sm leading-[1.65] text-[#1e375a]/78 sm:text-base">
                {project.description}
              </p>

              <ul className="space-y-2 pt-1">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1e375a]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00abe4]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#1e375a]/12 bg-[#f5f9fe] px-2.5 py-1 font-sans text-[11px] font-medium text-[#1e375a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`/projects/${project.slug}`}
                  variant="primary"
                  cursorLabel="Case Study"
                  className="w-full sm:w-auto"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                {project.liveUrl ? (
                  <MagneticButton
                    href={project.liveUrl}
                    external
                    variant="navy"
                    cursorLabel="Live App"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Live Demo</span>
                  </MagneticButton>
                ) : null}

                {project.repoUrl ? (
                  <MagneticButton
                    href={project.repoUrl}
                    external
                    variant="glass"
                    cursorLabel="GitHub"
                  >
                    <span>Source Repo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                ) : null}
              </div>
            </div>
          </div>

          {/* Interactive Distributed Request & API Blueprint */}
          <div className="lg:col-span-7">
            <div className="drone-code-surface flex h-full flex-col overflow-hidden rounded-[10px] border border-[#aac3e1]/25 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#172b47] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2 font-display text-xs font-semibold tracking-[0.04em] text-[#7dd3fc]">
                  <Link2 className="h-3.5 w-3.5 text-[#00abe4]" />
                  <span>LINKFORGE // CACHE &amp; WORKER TOPOLOGY</span>
                </div>
                <span className="rounded bg-[#00abe4]/15 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7dd3fc]">
                  Vercel + Render + Atlas
                </span>
              </div>

              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 sm:px-5">
                <button
                  type="button"
                  onClick={() => setSubTab("pipeline")}
                  className={`tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 font-display text-xs font-medium ${
                    subTab === "pipeline"
                      ? "bg-[#2364d2] text-white"
                      : "text-[#92a4b4] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span>Redirect &amp; Cache Flow</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSubTab("endpoints")}
                  className={`tactile-press inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 font-display text-xs font-medium ${
                    subTab === "endpoints"
                      ? "bg-[#2364d2] text-white"
                      : "text-[#92a4b4] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Activity className="h-3.5 w-3.5" />
                  <span>API Endpoints</span>
                </button>
              </div>

              <div className="flex-1 p-4 sm:p-6">
                {subTab === "pipeline" ? (
                  <div className="space-y-5">
                    {/* Topology Strip */}
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {[
                        { label: "Next.js 14", sub: "apps/web", icon: Globe },
                        { label: "Express API", sub: "apps/api", icon: ShieldCheck },
                        { label: "Redis Cache", sub: "TTL Fallback", icon: Zap },
                        { label: "MongoDB + Worker", sub: "Async Clicks", icon: Database },
                      ].map((node) => {
                        const Icon = node.icon;
                        return (
                          <div
                            key={node.label}
                            className="rounded-lg border border-white/10 bg-[#162a47] p-3"
                          >
                            <Icon className="h-4 w-4 text-[#00abe4]" />
                            <p className="mt-1.5 font-display text-xs font-semibold text-white">
                              {node.label}
                            </p>
                            <p className="font-sans text-[11px] font-medium text-[#92a4b4]">{node.sub}</p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Scenario Selector */}
                    <div className="flex flex-wrap gap-2">
                      {FLOW_SCENARIOS.map((sc) => {
                        const active = sc.id === activeScenario.id;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => setScenarioId(sc.id)}
                            className={`tactile-press min-h-[38px] rounded-md border px-3 py-1.5 font-sans text-xs font-medium ${
                              active
                                ? "border-[#00abe4] bg-[#00abe4] font-semibold text-white"
                                : "border-white/12 bg-[#162a47] text-[#cbd5e1] hover:border-white/30"
                            }`}
                          >
                            {sc.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Scenario Trace */}
                    <div className="rounded-lg border border-white/10 bg-[#0e1b30] p-4 font-sans text-xs">
                      <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                        <span className="font-medium text-[#92a4b4]">Execution Sequence</span>
                        <span className="rounded bg-[#ed5267]/15 px-2 py-0.5 font-display text-[11px] font-semibold text-[#ed5267]">
                          {activeScenario.status}
                        </span>
                      </div>
                      <p className="mb-3 font-sans text-xs leading-[1.6] text-[#cbd5e1]">
                        {activeScenario.detail}
                      </p>
                      <div className="space-y-1.5">
                        {activeScenario.steps.map((step, i) => (
                          <div key={step} className="flex items-start gap-3 text-[#7dd3fc]">
                            <span aria-hidden="true" className="tabular-nums text-[#92a4b4]">
                              0{i + 1}
                            </span>
                            <ArrowRight className="mt-1 h-3 w-3 shrink-0 text-[#00abe4]" />
                            <span className="font-medium">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5 font-sans text-xs">
                    {API_ENDPOINTS.map((ep) => (
                      <div
                        key={ep.path}
                        className="flex flex-col gap-1.5 rounded-lg border border-white/10 bg-[#162a47] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                              ep.method === "POST"
                                ? "bg-[#ed5267]/20 text-[#ed5267]"
                                : "bg-[#00abe4]/20 text-[#7dd3fc]"
                            }`}
                          >
                            {ep.method}
                          </span>
                          <span className="font-semibold text-white">{ep.path}</span>
                        </div>
                        <span className="font-sans text-xs text-[#cbd5e1]">{ep.note}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>
    </motion.article>
  );
}
