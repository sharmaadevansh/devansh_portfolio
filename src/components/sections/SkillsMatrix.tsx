"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Code2, Database, Layers, Monitor, Server, Wrench } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";

const GROUP_ICONS = {
  languages: Code2,
  frontend: Monitor,
  backend: Server,
  databases: Database,
  tools: Wrench,
  "core-cs": Layers,
} as const;

type HighlightScope = "all" | "devtrack-ai" | "windows-ipc-framework";

export function SkillsMatrix() {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [projectScope, setProjectScope] = useState<HighlightScope>("all");

  const visibleGroups =
    selectedGroup === "all"
      ? SITE_CONFIG.skillGroups
      : SITE_CONFIG.skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Languages, Stack & Computer Science Foundations."
          description="Grouped honestly by domain without arbitrary proficiency percentages. Filter by stack category or highlight technologies used inside each featured project."
        />

        <h3 id="skills-heading" className="sr-only">
          Interactive Technology Matrix
        </h3>

        {/* Interactive Controls */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filters (Horizontally scrollable on small mobile) */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === "all"}
              onClick={() => setSelectedGroup("all")}
              className={`min-h-[40px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                selectedGroup === "all"
                  ? "bg-slate-950 text-white shadow-sm"
                  : "glass-pill text-slate-700 hover:text-slate-950"
              }`}
            >
              All Domains
            </button>

            {SITE_CONFIG.skillGroups.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group.id)}
                  className={`min-h-[40px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-slate-950 text-white shadow-sm"
                      : "glass-pill text-slate-700 hover:text-slate-950"
                  }`}
                >
                  {group.category}
                </button>
              );
            })}
          </div>

          {/* Project Usage Cross-Highlighter */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl glass-pill p-1.5 self-start">
            <span className="px-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase">
              Trace Usage:
            </span>
            {(
              [
                { id: "all", label: "Overview" },
                { id: "devtrack-ai", label: "DevTrack.AI" },
                { id: "windows-ipc-framework", label: "Windows IPC" },
              ] as const
            ).map((item) => {
              const active = projectScope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProjectScope(item.id)}
                  className={`min-h-[34px] rounded-xl px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-blue-700 text-white"
                      : "text-slate-600 hover:bg-white/80 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2;

            return (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassPanel className="hover-glass-lift flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/10 bg-white/85 text-blue-700 shadow-xs">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="font-display text-base font-bold text-slate-950">
                            {group.category}
                          </h4>
                          <p className="font-mono text-[11px] text-slate-500">
                            {group.items.length} technologies
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                      {group.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => {
                        const projectsList: readonly string[] =
                          "projects" in skill && skill.projects ? skill.projects : [];
                        const isHighlighted =
                          projectScope !== "all" && projectsList.includes(projectScope);
                        const isDimmed = projectScope !== "all" && !isHighlighted;

                        return (
                          <motion.span
                            key={skill.name}
                            whileHover={{ y: -2, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 420, damping: 26 }}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                              isHighlighted
                                ? "border-blue-700/40 bg-blue-700 text-white shadow-sm"
                                : isDimmed
                                  ? "border-slate-900/6 bg-white/40 text-slate-400"
                                  : "border-slate-900/10 bg-white/85 text-slate-800 hover:border-blue-700/35 hover:text-blue-700"
                            }`}
                          >
                            <span>{skill.name}</span>
                          </motion.span>
                        );
                      })}
                    </div>
                  </div>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
