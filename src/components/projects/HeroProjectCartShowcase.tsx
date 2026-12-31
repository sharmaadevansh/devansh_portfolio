"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  Plus,
  ShoppingBag,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import {
  CatalogFilterGroup,
  CatalogProject,
  getAllCatalogProjects,
} from "@/lib/projects-catalog";
import { useProjectCart } from "@/lib/project-cart-store";

const FILTER_OPTIONS: { id: CatalogFilterGroup; label: string }[] = [
  { id: "all", label: "All Builds" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "systems", label: "Systems & OS" },
  { id: "extension", label: "Extensions" },
];

function ProjectCardPreviewBanner({ project }: { project: CatalogProject }) {
  const isSystems = project.accent === "systems";

  return (
    <div
      className={`relative overflow-hidden border-b px-4 py-3.5 ${
        isSystems
          ? "border-white/10 bg-[#1e375a] text-white"
          : "border-[#1e375a]/10 bg-gradient-to-br from-[#eef5fc] via-[#f7fbff] to-[#ddecfb] text-[#1e375a]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`inline-flex h-6 shrink-0 items-center rounded-[5px] px-2 font-display text-[11px] font-semibold tabular-nums uppercase ${
              isSystems ? "bg-[#00abe4] text-white" : "bg-[#1e375a] text-white"
            }`}
          >
            {project.index}
          </span>
          <span
            className={`truncate text-[11px] font-medium ${
              isSystems ? "text-[#cbd5e1]" : "text-[#1e375a]/75"
            }`}
          >
            {project.category}
          </span>
        </div>

        {project.liveUrl ? (
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              isSystems
                ? "bg-emerald-500/20 text-emerald-300"
                : "border border-emerald-600/20 bg-emerald-50 text-emerald-700"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Live</span>
          </span>
        ) : (
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              isSystems
                ? "bg-white/10 text-[#7dd3fc]"
                : "border border-[#1e375a]/12 bg-white text-[#2364d2]"
            }`}
          >
            {isSystems ? (
              <Terminal className="h-3 w-3" />
            ) : (
              <Layers className="h-3 w-3" />
            )}
            <span>Repo</span>
          </span>
        )}
      </div>

      {/* Compact Spec Highlight Strip */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.previewBadges.map((badge) => (
          <span
            key={badge}
            className={`max-w-full truncate rounded-md px-2 py-0.5 text-[11px] font-medium ${
              isSystems
                ? "border border-white/12 bg-[#162a47] text-[#7dd3fc]"
                : "border border-[#1e375a]/10 bg-white/90 text-[#1e375a]/85"
            }`}
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HeroProjectCartShowcase() {
  const allProjects = useMemo(() => getAllCatalogProjects(), []);
  const [filter, setFilter] = useState<CatalogFilterGroup>("all");
  const railRef = useRef<HTMLDivElement | null>(null);
  const {
    selectedIds,
    count,
    toggleProject,
    removeProject,
    openSheet,
  } = useProjectCart();

  const visibleProjects = useMemo(
    () =>
      filter === "all"
        ? allProjects
        : allProjects.filter((project) => project.filterGroup === filter),
    [allProjects, filter]
  );

  const selectedProjects = useMemo(
    () => allProjects.filter((p) => selectedIds.includes(p.id)),
    [allProjects, selectedIds]
  );

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(300, Math.round(rail.clientWidth * 0.72));
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 border-t border-[#1e375a]/10 pt-10 sm:mt-14"
      aria-labelledby="hero-storefront-heading"
    >
      {/* Storefront Header Row */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#1e375a] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#00abe4]" />
            <span>Interactive Project Catalog</span>
            <span className="h-3 w-px bg-[#1e375a]/15" />
            <span className="tabular-nums text-[#2364d2]">
              {allProjects.length} Verified Builds
            </span>
          </div>
          <h2
            id="hero-storefront-heading"
            className="font-display text-xl font-semibold tracking-[-0.015em] text-[#1e375a] sm:text-2xl"
          >
            Select &amp; Shortlist Engineering Projects
          </h2>
          <p className="max-w-[62ch] text-sm leading-[1.55] text-[#1e375a]/75">
            Add projects to your shortlist to compare architectures side-by-side or bundle selected builds directly into one inquiry.
          </p>
        </div>

        {/* Cart Drawer Trigger + Shelf Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll project cards left"
              className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll project cards right"
              className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={openSheet}
            data-cursor="Shortlist"
            className={`tactile-press inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-4 py-2 font-display text-xs font-semibold tracking-[0.05em] uppercase transition-all ${
              count > 0
                ? "drone-cta-cyan text-white"
                : "glass-pill text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Shortlist</span>
            <span
              className={`inline-flex h-6 min-w-[24px] items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                count > 0
                  ? "bg-white text-[#2364d2]"
                  : "bg-[#1e375a]/10 text-[#1e375a]"
              }`}
            >
              {count}
            </span>
          </button>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter top project storefront"
          className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.id;
            const totalForOption =
              option.id === "all"
                ? allProjects.length
                : allProjects.filter((p) => p.filterGroup === option.id).length;

            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={`tactile-press min-h-[40px] shrink-0 rounded-[6px] border px-3.5 py-1.5 font-display text-xs font-medium tracking-[0.04em] uppercase transition-colors ${
                  active
                    ? "border-[#2364d2] bg-[#2364d2] text-white shadow-xs"
                    : "border-[#1e375a]/12 bg-white/90 text-[#1e375a] hover:border-[#00abe4]"
                }`}
              >
                {option.label}{" "}
                <span className={`tabular-nums ${active ? "text-white/85" : "text-[#1e375a]/60"}`}>
                  ({totalForOption})
                </span>
              </button>
            );
          })}
        </div>

        <Link
          href="/#projects"
          className="inline-flex min-h-[40px] items-center gap-1.5 font-display text-xs font-semibold tracking-[0.05em] text-[#2364d2] uppercase hover:text-[#00abe4]"
        >
          <span>Full Deep Dives Below</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Horizontal E-Commerce Project Shelf */}
      <div
        ref={railRef}
        aria-label="Shortlistable engineering project cards"
        className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {visibleProjects.map((project) => {
          const inCart = selectedIds.includes(project.id);
          const visibleStack = project.techStack.slice(0, 3);
          const extraCount = Math.max(0, project.techStack.length - 3);

          return (
            <article
              key={project.id}
              className={`hover-glass-lift flex w-[84vw] max-w-[332px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[12px] glass-panel-strong transition-all sm:w-[345px] lg:w-[calc((100%-2rem)/3)] lg:max-w-none ${
                inCart
                  ? "ring-2 ring-[#2364d2] ring-offset-2 ring-offset-[#eef5fc]"
                  : ""
              }`}
            >
              <div>
                <ProjectCardPreviewBanner project={project} />

                <div className="space-y-3 p-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-[#1e375a]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-[1.55] text-[#1e375a]/75">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#1e375a]/12 bg-[#f5f9fe] px-2.5 py-0.5 text-[11px] font-medium text-[#1e375a]"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraCount > 0 ? (
                      <span className="rounded-md border border-[#1e375a]/10 bg-white px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#2364d2]">
                        +{extraCount}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Card Action Footer: Prominent Cart Toggle + Quick Secondary Links */}
              <div className="flex items-center gap-2 border-t border-[#1e375a]/8 bg-[#f9fcff] px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-pressed={inCart}
                  className={`tactile-press group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[7px] px-3.5 py-2 font-display text-xs font-semibold tracking-[0.04em] uppercase transition-colors ${
                    inCart
                      ? "bg-[#2364d2] text-white shadow-xs hover:bg-[#1e375a]"
                      : "border border-[#00abe4]/45 bg-white text-[#1e375a] hover:border-[#00abe4] hover:bg-[#00abe4] hover:text-white"
                  }`}
                >
                  {inCart ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Shortlisted</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5 text-[#00abe4] group-hover:text-white" />
                      <span>Add to Shortlist</span>
                    </>
                  )}
                </button>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open live demo of ${project.title}`}
                    aria-label={`Open live demo of ${project.title}`}
                    className="tactile-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border border-[#1e375a]/12 bg-white text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open source code for ${project.title}`}
                    aria-label={`Open GitHub repository for ${project.title}`}
                    className="tactile-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border border-[#1e375a]/12 bg-white text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
                  >
                    <Code2 className="h-4 w-4" />
                  </a>
                )}

                <Link
                  href={project.detailHref}
                  title={`${project.detailLabel} — ${project.title}`}
                  aria-label={`${project.detailLabel} for ${project.title}`}
                  className="tactile-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border border-[#1e375a]/12 bg-white text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Live Shortlist Summary Bar (appears when items are added) */}
      {selectedProjects.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex flex-col gap-3 rounded-xl glass-pill p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-xs font-semibold tracking-[0.04em] text-[#1e375a] uppercase">
              Shortlisted ({selectedProjects.length}):
            </span>
            {selectedProjects.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2364d2]/25 bg-white px-3 py-1 text-xs font-medium text-[#1e375a]"
              >
                <span>{item.title}</span>
                <button
                  type="button"
                  onClick={() => removeProject(item.id)}
                  aria-label={`Remove ${item.title} from shortlist`}
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#1e375a]/65 hover:bg-[#1e375a]/10 hover:text-[#1e375a]"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={openSheet}
            className="tactile-press drone-cta-cyan inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[6px] px-4 py-2 font-display text-xs font-semibold tracking-[0.05em] uppercase"
          >
            <span>Compare &amp; Inquire</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </motion.div>
      ) : null}
    </motion.div>
  );
}
