"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, ChevronUp, Layers } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DroneWaveBand } from "@/components/ui/DroneHorizonBg";

type HighlightScope = "all" | "devtrack-ai" | "windows-ipc-framework" | "linkforge";

export function SkillsMatrix() {
  const groups = SITE_CONFIG.skillGroups;
  const [activeIndex, setActiveIndex] = useState(0);
  const [projectScope, setProjectScope] = useState<HighlightScope>("all");
  const [showAllMatrix, setShowAllMatrix] = useState(false);

  const activeGroup = groups[activeIndex] ?? groups[0];

  const handleStep = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + groups.length) % groups.length);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative isolate scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 md:py-28"
    >
      {/* Signature Drone.io Atmospheric Wave Horizon */}
      <DroneWaveBand />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="Technical Stack"
          title="Languages, Stack & Computer Science Foundations."
          description="Select any domain to inspect the exact technologies and trace how they map to DevTrack.AI and Windows IPC Framework—with zero invented proficiency percentages."
          align="center"
        />

        <h3 id="skills-heading" className="sr-only">
          Interactive Technology Matrix
        </h3>

        {/* Project Usage Trace Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl glass-pill p-1.5">
            <span className="text-eyebrow px-2.5 font-display text-[11px] font-semibold text-[#1c120b]/75 uppercase">
              Trace Usage:
            </span>
            {(
              [
                { id: "all", label: "All Stack" },
                { id: "devtrack-ai", label: "DevTrack.AI" },
                { id: "windows-ipc-framework", label: "Windows IPC" },
                { id: "linkforge", label: "LinkForge" },
              ] as const
            ).map((item) => {
              const active = projectScope === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProjectScope(item.id)}
                  className={`tactile-press min-h-[38px] rounded-lg px-3.5 py-1.5 font-sans text-xs font-medium ${
                    active
                      ? "bg-[#ff6b00] text-white shadow-sm"
                      : "text-[#1c120b] hover:bg-[#1c120b]/5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Interactive Block (code-block_with-navigation) */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[10px] shadow-[0_30px_60px_0_rgba(230,126,34,0.24)] lg:flex lg:items-stretch">
          {/* Left Deep Espresso Spec Panel */}
          <div className="flex flex-1 flex-col justify-between bg-[#1c120b] p-5 text-white sm:p-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 font-sans text-xs font-medium text-[#ffb347]">
                  <Layers className="h-4 w-4 text-[#ff8c1a]" />
                  <span>stack/{activeGroup.id}.ts</span>
                </div>
                <span className="font-sans text-xs font-medium tabular-nums text-[#c4b5a5]">
                  {activeGroup.items.length} technologies
                </span>
              </div>

              {/* Syntax-Styled Spec Lines */}
              <div className="font-mono text-xs leading-[1.9] sm:text-[13px]">
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="w-5 shrink-0 border-r border-white/10 pr-2.5 text-right tabular-nums text-[#a8988a]">
                    1
                  </span>
                  <div>
                    <span className="text-[#ff7b54]">category:</span>{" "}
                    <span className="text-[#fffaf5]">&quot;{activeGroup.category}&quot;</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="w-5 shrink-0 border-r border-white/10 pr-2.5 text-right tabular-nums text-[#a8988a]">
                    2
                  </span>
                  <div className="min-w-0 break-words">
                    <span className="text-[#ff7b54]">focus:</span>{" "}
                    <span className="text-[#f5ebe0]">&quot;{activeGroup.description}&quot;</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="w-5 shrink-0 border-r border-white/10 pr-2.5 text-right tabular-nums text-[#a8988a]">
                    3
                  </span>
                  <div>
                    <span className="text-[#ff7b54]">technologies:</span>{" "}
                    <span className="text-[#ffb347]">[</span>
                  </div>
                </div>
              </div>

              {/* Interactive Skill Pills */}
              <div className="flex flex-wrap gap-2.5 pl-4 sm:pl-9">
                {activeGroup.items.map((skill) => {
                  const projectsList: readonly string[] =
                    "projects" in skill && skill.projects ? skill.projects : [];
                  const isHighlighted =
                    projectScope !== "all" && projectsList.includes(projectScope);
                  const isDimmed = projectScope !== "all" && !isHighlighted;

                  return (
                    <motion.span
                      key={skill.name}
                      layout
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 26 }}
                      className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-sans text-xs font-medium transition-all ${
                        isHighlighted
                          ? "border-[#ff6b00] bg-[#ff6b00] text-white shadow-[0_8px_20px_-6px_rgba(255,107,0,0.55)]"
                          : isDimmed
                            ? "border-white/10 bg-white/5 text-white/40"
                            : "border-white/15 bg-[#2a1c12] text-white hover:border-[#ff8c1a]/65"
                      }`}
                    >
                      <span>{skill.name}</span>
                    </motion.span>
                  );
                })}
              </div>

              <div className="font-mono text-xs text-[#c4b5a5]">
                <span className="inline-block w-5 border-r border-white/10 pr-2.5 text-right tabular-nums">
                  4
                </span>
                <span className="pl-4">]</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#c4b5a5]">
              <span>
                Domain <strong className="tabular-nums text-white">0{activeIndex + 1}</strong> of{" "}
                <strong className="tabular-nums text-white">0{groups.length}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowAllMatrix((prev) => !prev)}
                className="font-display font-medium text-[#ffb347] hover:text-white"
              >
                {showAllMatrix ? "Hide Full Matrix" : "View All 6 Domains Together →"}
              </button>
            </div>
          </div>

          {/* Right Vertical Selector Column (#fffcf8 + sliding #d94f00 bar) */}
          <div className="flex flex-col bg-[#fffcf8] lg:w-[300px] lg:shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous skill category"
              className="hidden min-h-[46px] items-center justify-center border-b border-[#1c120b]/10 text-[#1c120b]/55 hover:text-[#d94f00] lg:flex"
            >
              <ChevronUp className="h-4 w-4" />
            </button>

            <div
              role="tablist"
              aria-label="Skill categories"
              className="flex flex-1 overflow-x-auto lg:flex-col lg:overflow-visible"
            >
              {groups.map((group, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative flex min-h-[54px] shrink-0 items-center justify-between border-b border-[#1c120b]/10 px-5 py-3.5 text-left font-display text-sm font-medium transition-colors sm:px-6 lg:text-[16px] ${
                      isActive
                        ? "text-white"
                        : "text-[#1c120b]/85 hover:text-[#d94f00]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="drone-skill-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 z-0 bg-[#d94f00] lg:-left-2 lg:rounded-r-[6px]"
                      >
                        {/* Directional Arrow Pointer into Espresso Block */}
                        <span
                          aria-hidden="true"
                          className="hidden lg:block lg:absolute lg:top-1/2 lg:-left-2.5 lg:h-4 lg:w-4 lg:-translate-y-1/2 lg:rotate-45 lg:bg-[#d94f00]"
                        />
                      </motion.span>
                    ) : null}

                    <span className="relative z-10 pr-2">{group.category}</span>
                    <span
                      className={`relative z-10 font-display text-xs font-medium tabular-nums ${
                        isActive ? "text-white/85" : "text-[#1c120b]/45"
                      }`}
                    >
                      {group.items.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next skill category"
              className="hidden min-h-[46px] items-center justify-center text-[#1c120b]/55 hover:text-[#d94f00] lg:flex"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Optional Expanded Overview Grid */}
        {showAllMatrix ? (
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3">
            {groups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-[#1c120b]/10 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(28,18,11,0.12)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-medium text-[#1c120b]">
                    {group.category}
                  </h4>
                  <span className="font-display text-xs font-semibold tabular-nums text-[#d94f00]">
                    {group.items.length}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#1c120b]/70">
                  {group.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const projectsList: readonly string[] =
                      "projects" in skill && skill.projects ? skill.projects : [];
                    const isHighlighted =
                      projectScope !== "all" && projectsList.includes(projectScope);
                    const isDimmed = projectScope !== "all" && !isHighlighted;
                    return (
                      <span
                        key={skill.name}
                        className={`rounded-md border px-2.5 py-1 font-sans text-xs font-medium ${
                          isHighlighted
                            ? "border-[#ff6b00] bg-[#ff6b00] text-white"
                            : isDimmed
                              ? "border-[#1c120b]/8 bg-[#fffaf3] text-[#1c120b]/40"
                              : "border-[#1c120b]/12 bg-[#fff7ed] text-[#1c120b]"
                        }`}
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
