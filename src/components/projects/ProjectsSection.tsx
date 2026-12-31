"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, FolderGit2 } from "lucide-react";
import { AdditionalRepoProject, SITE_CONFIG } from "@/config/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DevTrackShowcase } from "@/components/projects/DevTrackShowcase";
import { WindowsIpcShowcase } from "@/components/projects/WindowsIpcShowcase";
import { LinkForgeShowcase } from "@/components/projects/LinkForgeShowcase";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";

type ProjectFilter = "all" | "fullstack" | "systems" | "extension";

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const showDevTrack = filter === "all" || filter === "fullstack";
  const showWindowsIpc = filter === "all" || filter === "systems";
  const showLinkForge = filter === "all" || filter === "fullstack";

  const filteredAdditional = (
    SITE_CONFIG.additionalProjects as AdditionalRepoProject[]
  ).filter((item) => filter === "all" || item.filterGroup === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Featured GitHub Engineering"
          title="Full-Stack Platforms, Systems Tools & Browser Engineering."
          description="Selected production and systems repositories from github.com/sharmaadevansh—each linked directly to source code, live deployments, and interactive architecture views."
        />

        <h2 id="projects-heading" className="sr-only">
          Featured Projects and GitHub Repositories
        </h2>

        {/* Filter & GitHub Archive Bar */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap"
          >
            {(
              [
                { id: "all", label: "All Selected (5)" },
                { id: "fullstack", label: "Full-Stack & SaaS (3)" },
                { id: "systems", label: "Systems & OS (1)" },
                { id: "extension", label: "Browser Tooling (1)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`tactile-press min-h-[40px] shrink-0 rounded-[6px] border px-4 py-2 font-display text-xs font-medium tracking-[0.04em] uppercase ${
                    active
                      ? "border-[#d94f00] bg-[#d94f00] text-white shadow-xs"
                      : "border-[#1c120b]/12 bg-[#fff7ed] text-[#1c120b] hover:border-[#ff6b00]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={`${SITE_CONFIG.contact.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-[6px] border border-[#1c120b]/15 bg-white px-4 py-2 font-display text-xs font-semibold tracking-[0.05em] text-[#1c120b] uppercase hover:border-[#ff6b00] hover:text-[#d94f00]"
          >
            <FolderGit2 className="h-4 w-4 text-[#ff6b00]" />
            <span>All GitHub Repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Tier 1: Flagship Interactive Project Showcases */}
        <div className="space-y-10 lg:space-y-14">
          {showDevTrack ? <DevTrackShowcase /> : null}
          {showWindowsIpc ? <WindowsIpcShowcase /> : null}
          {showLinkForge ? <LinkForgeShowcase /> : null}
        </div>

        {/* Tier 2: Additional Verified GitHub Repositories */}
        {filteredAdditional.length > 0 ? (
          <div className="mt-14 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#1c120b]/10 pt-10">
              <div>
                <p className="text-eyebrow font-display text-[11px] font-semibold text-[#d94f00] uppercase">
                  Additional Repositories
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#1c120b]">
                  Monorepo &amp; Browser Extension Work
                </h3>
              </div>
              <span className="font-sans text-xs font-medium text-[#1c120b]/70">
                Synced from github.com/sharmaadevansh
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {filteredAdditional.map((repo, idx) => {
                const targetHref = repo.liveUrl || repo.repoUrl;
                return (
                <motion.article
                  key={repo.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <GlassPanel variant="strong" className="hover-glass-lift flex h-full flex-col justify-between overflow-hidden">
                    {/* Clickable Preview Image Banner directly linking to Live/Repo */}
                    <a
                      href={targetHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.title} live link`}
                      className="group/preview relative block aspect-[16/9] w-full overflow-hidden border-b border-[#1c120b]/10 bg-[#fff5ea]"
                    >
                      <Image
                        src={repo.previewImage}
                        alt={`${repo.title} preview`}
                        fill
                        unoptimized
                        sizes="(max-width: 767px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover/preview:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-[#1c120b]/10 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1c120b] shadow-xs backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b00]" />
                        <span>{repo.previewSpec}</span>
                      </span>
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-[#1c120b]/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <span>{repo.liveUrl ? "Open Live" : "Open Repo"}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#ff8c1a]" />
                      </span>
                    </a>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-[5px] bg-[#1c120b] px-2.5 py-1 font-display text-[11px] font-semibold tabular-nums text-white uppercase">
                              Project {repo.index}
                            </span>
                            <span className="rounded-[5px] border border-[#1c120b]/12 bg-[#fff7ed] px-2.5 py-1 font-sans text-[11px] font-medium text-[#1c120b]">
                              {repo.category}
                            </span>
                          </div>
                          <span className="font-sans text-[11px] font-semibold text-[#d94f00]">
                            {repo.repoName}
                          </span>
                        </div>

                        <h4 className="font-display text-2xl font-semibold text-[#1c120b]">
                          <a
                            href={targetHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#d94f00]"
                          >
                            {repo.title}
                          </a>
                        </h4>

                        <p className="text-pretty text-sm leading-[1.65] text-[#1c120b]/78 sm:text-base">
                          {repo.description}
                        </p>

                        <ul className="space-y-2 pt-1">
                          {repo.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-[#1c120b]/85">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b00]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 space-y-5 border-t border-[#1c120b]/10 pt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {repo.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[#1c120b]/12 bg-[#fff7ed] px-2.5 py-1 font-sans text-[11px] font-medium text-[#1c120b]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <MagneticButton
                            href={targetHref}
                            external
                            variant="primary"
                            cursorLabel={repo.liveUrl ? "Live" : "GitHub"}
                            className="w-full sm:w-auto"
                          >
                            <span>{repo.liveUrl ? "Open Live Site" : "View on GitHub"}</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </MagneticButton>
                        </div>
                      </div>
                    </div>
                  </GlassPanel>
                </motion.article>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
