"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FileText,
  Lock,
  Network,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";

const IPC_STAGES = [
  {
    id: "winsock",
    step: "01",
    title: "Winsock2 HTTP Server",
    layer: "Network & REST Surface",
    icon: Network,
    summary:
      "Raw Win32 socket listener accepting client connections and dispatching custom REST endpoints without external HTTP abstractions.",
    trace: [
      "$ ipc_server.exe --bind 127.0.0.1 --mode multithreaded",
      "[winsock2] WSAStartup initialized · listening on TCP socket",
      "[router]   Dispatched incoming request to custom REST handler",
    ],
  },
  {
    id: "security",
    step: "02",
    title: "Token Auth & XOR Layer",
    layer: "Security & Audit",
    icon: Lock,
    summary:
      "Validates token credentials per client interaction, applies XOR payload encryption across IPC frames, and emits audit log entries.",
    trace: [
      "[auth]   Verifying caller bearer token before pipe/memory access",
      "[cipher] Applying XOR payload encryption/decryption frame",
      "[audit]  Recorded authenticated client action to audit log",
    ],
  },
  {
    id: "sync",
    step: "03",
    title: "Spinlock & Race Guard",
    layer: "Concurrency Control",
    icon: ShieldAlert,
    summary:
      "Guards critical shared-memory writes with spinlock synchronization to prevent concurrent thread/process race conditions.",
    trace: [
      "[sync]   Worker thread acquiring spinlock on shared region",
      "[guard]  Critical section isolated — preventing concurrent write races",
      "[sync]   Spinlock released cleanly upon buffer commit",
    ],
  },
  {
    id: "win32-ipc",
    step: "04",
    title: "Named Pipes & Shared Memory",
    layer: "Win32 Kernel Transport",
    icon: Cpu,
    summary:
      "Combines Win32 Named Pipes for structured client-server messaging with mapped Shared Memory segments for direct inter-process exchange.",
    trace: [
      "[pipe]   CreateNamedPipe / ConnectNamedPipe stream active",
      "[shmem]  CreateFileMapping & MapViewOfFile buffer synchronized",
      "[done]   IPC transaction committed across process boundary",
    ],
  },
] as const;

export function WindowsIpcShowcase() {
  const project = SITE_CONFIG.projects[1];
  const [selectedStageId, setSelectedStageId] = useState<string>(IPC_STAGES[0].id);
  const activeStage =
    IPC_STAGES.find((stage) => stage.id === selectedStageId) ?? IPC_STAGES[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="project-ipc-title"
    >
      <GlassPanel variant="systems" className="p-5 text-slate-100 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Terminal & Architecture Flow (Left on Desktop for Asymmetric Rhythm) */}
          <div className="order-2 flex flex-col justify-between gap-5 lg:order-1 lg:col-span-7">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4 sm:p-5">
              {/* Terminal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-sky-300">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>WIN32_IPC_ARCHITECTURE // INTERACTIVE_SPEC</span>
                </div>
                <span className="rounded border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                  C++ · CMake · Win32
                </span>
              </div>

              {/* 4-Stage Clickable Pipeline */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {IPC_STAGES.map((stage) => {
                  const Icon = stage.icon;
                  const active = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`tactile-press group flex flex-col items-start rounded-xl border p-3.5 text-left ${
                        active
                          ? "border-sky-400/60 bg-sky-500/12 shadow-[0_0_0_1px_rgba(56,189,248,0.2)]"
                          : "border-slate-800 bg-slate-900/65 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-eyebrow font-mono text-[11px] font-semibold tabular-nums text-sky-400 uppercase">
                          STAGE {stage.step}
                        </span>
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-sky-300" : "text-slate-400 group-hover:text-slate-200"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 font-display text-sm font-bold text-white">
                        {stage.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                        {stage.layer}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Architecture Flow Strip */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3 py-2.5 font-mono text-[11px] text-slate-300">
                {IPC_STAGES.map((stage, idx) => (
                  <React.Fragment key={stage.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`rounded px-1.5 py-0.5 transition-colors ${
                        stage.id === activeStage.id
                          ? "bg-sky-400/20 font-semibold text-sky-300"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {stage.title}
                    </button>
                    {idx < IPC_STAGES.length - 1 ? (
                      <ArrowRight className="h-3 w-3 shrink-0 text-slate-600" />
                    ) : null}
                  </React.Fragment>
                ))}
              </div>

              {/* Active Subsystem Terminal Output */}
              <div className="mt-4 rounded-xl border border-slate-800 bg-[#060a13] p-4 font-mono text-xs">
                <div className="mb-2.5 flex items-center justify-between border-b border-slate-800/80 pb-2 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-sky-400" />
                    <span>Subsystem Trace: {activeStage.title}</span>
                  </span>
                  <span className="text-emerald-400">ACTIVE LAYER</span>
                </div>

                <p className="mb-3 font-sans text-xs leading-relaxed text-slate-300">
                  {activeStage.summary}
                </p>

                <div className="space-y-1.5">
                  {activeStage.trace.map((line) => (
                    <div key={line} className="leading-relaxed text-sky-200/90">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Systems Narrative & Technical Highlights */}
          <div className="order-1 flex flex-col justify-between space-y-6 lg:order-2 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 font-mono text-[11px] font-semibold text-sky-300">
                  PROJECT {project.index}
                </span>
                <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 font-mono text-[11px] font-medium text-slate-300">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-ipc-title"
                className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {project.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-xs text-slate-200"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`/projects/${project.slug}`}
                  variant="glass"
                  cursorLabel="Case Study"
                  className="w-full !border-sky-400/35 !bg-sky-400 !text-slate-950 hover:!bg-sky-300 sm:w-auto"
                >
                  <span>Inspect Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                {project.repoUrl ? (
                  <MagneticButton
                    href={project.repoUrl}
                    external
                    variant="ghost"
                    className="!border-slate-700 !text-slate-200 hover:!bg-slate-800"
                    cursorLabel="GitHub"
                  >
                    <span>Source Repo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>
    </motion.article>
  );
}
