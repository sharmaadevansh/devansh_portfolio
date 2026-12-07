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
      "Guards critical shared-memory writes with InterlockedCompareExchange spinlocks to prevent concurrent thread/process race conditions.",
    trace: [
      "[sync]   Worker acquiring InterlockedCompareExchange spinlock",
      "[guard]  Critical section isolated — preventing concurrent write races",
      "[sync]   Spinlock released cleanly upon buffer commit",
    ],
  },
  {
    id: "win32-ipc",
    step: "04",
    title: "Pipes, Mailslots & Shared Memory",
    layer: "Win32 Kernel Transport",
    icon: Cpu,
    summary:
      "Combines Win32 Named Pipes and CreateMailslot message queues with mapped Shared Memory segments (`ipc_core.h`), controllable via `dashboard.html`.",
    trace: [
      "[pipe]   CreateNamedPipe / CreateMailslot streams active",
      "[shmem]  CreateFileMapping & MapViewOfFile buffer synchronized",
      "[done]   IPC transaction committed + monitored on :8080",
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
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="project-ipc-title"
    >
      <GlassPanel variant="systems" className="p-5 text-white sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Systems Terminal & Pipeline */}
          <div className="order-2 flex flex-col justify-between gap-5 lg:order-1 lg:col-span-7">
            <div className="rounded-[10px] border border-white/12 bg-[#162a47] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 font-display text-xs font-semibold tracking-[0.04em] text-[#7dd3fc]">
                  <Terminal className="h-3.5 w-3.5 text-[#00abe4]" />
                  <span>WIN32_IPC_ARCHITECTURE // INTERACTIVE_SPEC</span>
                </div>
                <span className="rounded bg-[#00abe4]/15 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#7dd3fc]">
                  C++ · CMake · Win32
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {IPC_STAGES.map((stage) => {
                  const Icon = stage.icon;
                  const active = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`tactile-press group flex flex-col items-start rounded-lg border p-3.5 text-left ${
                        active
                          ? "border-[#00abe4] bg-[#2364d2]/35 shadow-[0_0_0_1px_rgba(0,171,228,0.25)]"
                          : "border-white/10 bg-[#1e375a]/75 hover:border-white/25"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-eyebrow font-display text-[11px] font-semibold tabular-nums text-[#7dd3fc] uppercase">
                          STAGE {stage.step}
                        </span>
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-[#00abe4]" : "text-[#92a4b4] group-hover:text-white"
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 font-display text-sm font-semibold text-white">
                        {stage.title}
                      </p>
                      <p className="mt-0.5 font-sans text-[11px] font-medium text-[#92a4b4]">
                        {stage.layer}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#11223a] px-3 py-2.5 font-sans text-[11px] font-medium text-[#cbd5e1]">
                {IPC_STAGES.map((stage, idx) => (
                  <React.Fragment key={stage.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`rounded px-2 py-0.5 transition-colors ${
                        stage.id === activeStage.id
                          ? "bg-[#00abe4] font-semibold text-white"
                          : "text-[#92a4b4] hover:text-white"
                      }`}
                    >
                      {stage.title}
                    </button>
                    {idx < IPC_STAGES.length - 1 ? (
                      <ArrowRight className="h-3 w-3 shrink-0 text-[#92a4b4]/60" />
                    ) : null}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-4 rounded-lg border border-white/10 bg-[#0e1b30] p-4 font-sans text-xs">
                <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-[#92a4b4]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <FileText className="h-3.5 w-3.5 text-[#00abe4]" />
                    <span>Subsystem Trace: {activeStage.title}</span>
                  </span>
                  <span className="font-display font-semibold text-[#ed5267]">ACTIVE LAYER</span>
                </div>

                <p className="mb-3 font-sans text-xs leading-[1.6] text-[#cbd5e1]">
                  {activeStage.summary}
                </p>

                <div className="space-y-1.5 font-mono">
                  {activeStage.trace.map((line, idx) => (
                    <div key={line} className="flex items-start gap-3 leading-relaxed text-[#7dd3fc]">
                      <span aria-hidden="true" className="select-none tabular-nums text-[#92a4b4]">
                        0{idx + 1}
                      </span>
                      <span>{line}</span>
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
                <span className="rounded-[5px] bg-[#00abe4] px-3 py-1 font-display text-[11px] font-semibold tabular-nums text-white uppercase">
                  Project {project.index}
                </span>
                <span className="rounded-[5px] border border-white/15 bg-[#162a47] px-3 py-1 font-sans text-[11px] font-medium text-[#cbd5e1]">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-ipc-title"
                className="font-display text-2xl font-semibold tracking-[-0.015em] text-white sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="text-pretty text-sm leading-[1.65] text-[#cbd5e1] sm:text-base">
                {project.description}
              </p>

              <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {project.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-md border border-white/10 bg-[#162a47] px-3 py-2 font-sans text-xs font-medium text-white"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ed5267]" />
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
                    className="rounded-md border border-white/12 bg-[#162a47] px-2.5 py-1 font-sans text-[11px] font-medium text-[#7dd3fc]"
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
                  <span>Inspect Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                {project.repoUrl ? (
                  <MagneticButton
                    href={project.repoUrl}
                    external
                    variant="ghost"
                    className="!text-white hover:!text-[#7dd3fc]"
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
