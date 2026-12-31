"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  LayoutGrid,
  Plus,
  ShoppingBag,
  Sparkles,
  StretchHorizontal,
  X,
} from "lucide-react";
import {
  CatalogFilterGroup,
  CatalogProject,
  getAllCatalogProjects,
} from "@/lib/projects-catalog";
import { useProjectCart } from "@/lib/project-cart-store";
import { SITE_CONFIG } from "@/config/site";

const FILTER_OPTIONS: { id: CatalogFilterGroup; label: string }[] = [
  { id: "all", label: "All Builds" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "systems", label: "Systems & APIs" },
  { id: "extension", label: "Extensions & Labs" },
];

function MyntraProjectPreview({ project }: { project: CatalogProject }) {
  const isLive = Boolean(project.liveUrl);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#1c120b]/10 bg-[#fff5ea]">
      {/* Real preview image slot (swap /public/projects/*.svg with screenshots anytime) */}
      <Image
        src={project.previewImage}
        alt={`${project.title} preview showcase`}
        fill
        unoptimized
        sizes="(max-width: 639px) 82vw, (max-width: 1023px) 46vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover/link:scale-[1.04]"
      />

      {/* Top-Left Live / Source / Demo Status Tag */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5">
        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-xs backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Live</span>
          </span>
        ) : project.isDemoTile ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#ff6b00]/30 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#d94f00] shadow-xs backdrop-blur-sm">
            <span>Demo Slot</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#1c120b]/12 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1c120b] shadow-xs backdrop-blur-sm">
            <span>GitHub Repo</span>
          </span>
        )}
      </div>

      {/* Top-Right Index Pill */}
      <span className="absolute top-3 right-3 rounded-md bg-[#1c120b]/90 px-2 py-0.5 font-display text-[11px] font-semibold tabular-nums text-white shadow-xs">
        {project.index}
      </span>

      {/* Bottom-Left Signature Myntra Frosted Spec Pill */}
      <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-[#1c120b]/10 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1c120b] shadow-sm backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b00]" />
        <span>{project.previewSpec}</span>
      </div>

      {/* Hover Reveal Action Ribbon (Classic Myntra Quick-Open Slide-Up) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-[#1c120b]/92 px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase transition-transform duration-200 ease-out group-hover/link:translate-y-0">
        <span>{isLive ? "Open Live Site" : "Open Live Repository"}</span>
        <ExternalLink className="h-3.5 w-3.5 text-[#ff8c1a]" />
      </div>
    </div>
  );
}

export function HeroProjectCartShowcase() {
  const allProjects = useMemo(() => getAllCatalogProjects(), []);
  const [filter, setFilter] = useState<CatalogFilterGroup>("all");
  const [layoutMode, setLayoutMode] = useState<"grid" | "carousel">("grid");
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
    const step = Math.max(280, Math.round(rail.clientWidth * 0.72));
    rail.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <motion.div
      id="projects"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 scroll-mt-24 border-t border-[#1c120b]/10 pt-10 sm:mt-14"
      aria-labelledby="hero-storefront-heading"
    >
      {/* Storefront Header Row */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#1c120b] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#ff6b00]" />
            <span>Project Storefront Gallery</span>
            <span className="h-3 w-px bg-[#1c120b]/15" />
            <span className="tabular-nums text-[#d94f00]">
              {allProjects.length} Showcase Tiles
            </span>
          </div>
          <h2
            id="hero-storefront-heading"
            className="font-display text-xl font-semibold tracking-[-0.015em] text-[#1c120b] sm:text-2xl"
          >
            Browse, Preview &amp; Shortlist Projects
          </h2>
          <p className="max-w-[64ch] text-sm leading-[1.55] text-[#1c120b]/75">
            Click any project preview tile to launch it live directly, or shortlist builds into your cart to compare architectures and inquire together.
          </p>
        </div>

        {/* Layout Toggle + Cart Trigger */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="hidden items-center rounded-full glass-pill p-1 sm:inline-flex">
            <button
              type="button"
              onClick={() => setLayoutMode("grid")}
              aria-pressed={layoutMode === "grid"}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-semibold uppercase transition-colors ${
                layoutMode === "grid"
                  ? "bg-[#1c120b] text-white"
                  : "text-[#1c120b]/75 hover:text-[#1c120b]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid ({visibleProjects.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setLayoutMode("carousel")}
              aria-pressed={layoutMode === "carousel"}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-semibold uppercase transition-colors ${
                layoutMode === "carousel"
                  ? "bg-[#1c120b] text-white"
                  : "text-[#1c120b]/75 hover:text-[#1c120b]"
              }`}
            >
              <StretchHorizontal className="h-3.5 w-3.5" />
              <span>Shelf</span>
            </button>
          </div>

          {layoutMode === "carousel" ? (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll project tiles left"
                className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll project tiles right"
                className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}

          <button
            type="button"
            onClick={openSheet}
            data-cursor="Shortlist"
            className={`tactile-press inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-4 py-2 font-display text-xs font-semibold tracking-[0.05em] uppercase transition-all ${
              count > 0
                ? "drone-cta-cyan text-white"
                : "glass-pill text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Shortlist</span>
            <span
              className={`inline-flex h-6 min-w-[24px] items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                count > 0
                  ? "bg-white text-[#d94f00]"
                  : "bg-[#1c120b]/10 text-[#1c120b]"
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
                    ? "border-[#d94f00] bg-[#d94f00] text-white shadow-xs"
                    : "border-[#1c120b]/12 bg-white/95 text-[#1c120b] hover:border-[#ff6b00]"
                }`}
              >
                {option.label}{" "}
                <span className={`tabular-nums ${active ? "text-white/85" : "text-[#1c120b]/60"}`}>
                  ({totalForOption})
                </span>
              </button>
            );
          })}
        </div>

        <a
          href={`${SITE_CONFIG.contact.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 font-display text-xs font-semibold tracking-[0.05em] text-[#d94f00] uppercase hover:text-[#ff6b00]"
        >
          <span>All GitHub Repositories</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Myntra-Style Clickable Product Cards (Grid on Desktop/Tablet, Swipe Shelf on Mobile or Carousel Mode) */}
      <div
        ref={railRef}
        aria-label="Clickable project tiles"
        className={
          layoutMode === "grid"
            ? "mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }
      >
        {visibleProjects.map((project) => {
          const inCart = selectedIds.includes(project.id);
          const visibleStack = project.techStack.slice(0, 3);
          const extraCount = Math.max(0, project.techStack.length - 3);
          const liveTitle = project.liveUrl
            ? `Open live site: ${project.title}`
            : `Open repository: ${project.title}`;

          return (
            <article
              key={project.id}
              className={`hover-glass-lift flex flex-col justify-between overflow-hidden rounded-[12px] glass-panel-strong transition-all ${
                layoutMode === "grid"
                  ? "w-[82vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                  : "w-[82vw] max-w-[300px] shrink-0 snap-start sm:w-[295px] lg:w-[calc((100%-3rem)/4)] lg:max-w-none"
              } ${
                inCart
                  ? "ring-2 ring-[#d94f00] ring-offset-2 ring-offset-[#fff5ea]"
                  : ""
              }`}
            >
              {/* Directly Clickable Myntra-Style Image + Metadata Link */}
              <a
                href={project.primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                title={liveTitle}
                aria-label={liveTitle}
                className="group/link flex flex-1 flex-col focus-visible:outline-offset-[-3px]"
              >
                <MyntraProjectPreview project={project} />

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold tracking-[0.01em] text-[#1c120b] transition-colors group-hover/link:text-[#d94f00]">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#1c120b]/45 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#d94f00]" />
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#d94f00]">
                      {project.category}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-[1.55] text-[#1c120b]/75">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#1c120b]/10 bg-[#fff7ed] px-2 py-0.5 text-[11px] font-medium text-[#1c120b]"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraCount > 0 ? (
                      <span className="rounded border border-[#1c120b]/10 bg-white px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#d94f00]">
                        +{extraCount}
                      </span>
                    ) : null}
                  </div>
                </div>
              </a>

              {/* Sibling Action Footer: Myntra Wishlist/Shortlist + Deep Dive Link */}
              <div className="flex items-center gap-2 border-t border-[#1c120b]/8 bg-[#fffaf3] px-3.5 py-3">
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-pressed={inCart}
                  className={`tactile-press group inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[7px] px-3 py-2 font-display text-xs font-semibold tracking-[0.04em] uppercase transition-colors ${
                    inCart
                      ? "bg-[#d94f00] text-white shadow-xs hover:bg-[#1c120b]"
                      : "border border-[#1c120b]/15 bg-white text-[#1c120b] hover:border-[#ff6b00] hover:bg-[#ff6b00] hover:text-white"
                  }`}
                >
                  {inCart ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Shortlisted</span>
                    </>
                  ) : (
                    <>
                      <Heart className="h-3.5 w-3.5 text-[#ff6b00] group-hover:text-white" />
                      <span>Shortlist</span>
                    </>
                  )}
                </button>

                {project.detailHref.startsWith("http") ? (
                  <a
                    href={project.detailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${project.detailLabel} — ${project.title}`}
                    aria-label={`${project.detailLabel} for ${project.title}`}
                    className="tactile-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border border-[#1c120b]/12 bg-white text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
                  >
                    <Plus className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={project.detailHref}
                    title={`${project.detailLabel} — ${project.title}`}
                    aria-label={`${project.detailLabel} for ${project.title}`}
                    className="tactile-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] border border-[#1c120b]/12 bg-white text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
                  >
                    <Plus className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Live Shortlist Summary Bar */}
      {selectedProjects.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex flex-col gap-3 rounded-xl glass-pill p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-xs font-semibold tracking-[0.04em] text-[#1c120b] uppercase">
              Shortlisted ({selectedProjects.length}):
            </span>
            {selectedProjects.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d94f00]/25 bg-white px-3 py-1 text-xs font-medium text-[#1c120b]"
              >
                <span>{item.title}</span>
                <button
                  type="button"
                  onClick={() => removeProject(item.id)}
                  aria-label={`Remove ${item.title} from shortlist`}
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#1c120b]/65 hover:bg-[#1c120b]/10 hover:text-[#1c120b]"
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
