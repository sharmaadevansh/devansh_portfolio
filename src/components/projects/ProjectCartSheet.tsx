"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Columns2,
  Copy,
  ExternalLink,
  FolderGit2,
  List,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { getAllCatalogProjects } from "@/lib/projects-catalog";
import { useProjectCart } from "@/lib/project-cart-store";

export function ProjectCartSheet() {
  const pathname = usePathname();
  const router = useRouter();
  const allProjects = useMemo(() => getAllCatalogProjects(), []);
  const {
    selectedIds,
    count,
    sheetOpen,
    addProjects,
    removeProject,
    clearCart,
    closeSheet,
    attachToInquiry,
  } = useProjectCart();

  const [viewMode, setViewMode] = useState<"shortlist" | "compare">("shortlist");
  const [copiedSummary, setCopiedSummary] = useState(false);

  const selectedProjects = useMemo(
    () => allProjects.filter((p) => selectedIds.includes(p.id)),
    [allProjects, selectedIds]
  );

  useEffect(() => {
    if (!sheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSheet();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sheetOpen, closeSheet]);

  const handleCopySummary = async () => {
    if (selectedProjects.length === 0) return;
    const summaryText = selectedProjects
      .map(
        (p, idx) =>
          `${idx + 1}. ${p.title} (${p.category})\n   Stack: ${p.techStack.join(", ")}\n   Repo: ${p.repoUrl}${p.liveUrl ? `\n   Live: ${p.liveUrl}` : ""}`
      )
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(
        `Devansh Sharma — Shortlisted Engineering Projects:\n\n${summaryText}`
      );
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleInquireSelected = () => {
    attachToInquiry();
    window.dispatchEvent(
      new CustomEvent("portfolio:attach-projects", {
        detail: selectedProjects.map((p) => p.title),
      })
    );

    if (pathname !== "/") {
      router.push("/#contact");
      return;
    }

    window.dispatchEvent(
      new CustomEvent("portfolio:scroll-to", { detail: "#contact" })
    );
  };

  return (
    <AnimatePresence>
      {sheetOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shortlist-sheet-title"
        >
          {/* Scrim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeSheet}
            aria-hidden="true"
            className="fixed inset-0 bg-[#1c120b]/30 backdrop-blur-[2px]"
          />

          {/* Trailing Liquid Glass Sheet Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col liquid-glass-sheet border-l border-[#1c120b]/12 shadow-[0_24px_80px_rgba(28,18,11,0.22)] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            {/* Sheet Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1c120b]/10 px-5 py-4 sm:px-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff6b00]/15 text-[#d94f00]">
                    <ShoppingBag className="h-4 w-4" />
                  </span>
                  <div>
                    <h2
                      id="shortlist-sheet-title"
                      className="font-display text-lg font-semibold text-[#1c120b] sm:text-xl"
                    >
                      Project Shortlist
                    </h2>
                    <p className="text-xs text-[#1c120b]/70">
                      <span className="font-semibold tabular-nums text-[#d94f00]">
                        {count}
                      </span>{" "}
                      {count === 1 ? "project" : "projects"} selected for comparison or inquiry
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {count > 0 ? (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="tactile-press inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1c120b]/12 bg-white px-3 text-xs font-medium text-[#1c120b]/75 hover:border-red-300 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Clear</span>
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={closeSheet}
                  aria-label="Close project shortlist"
                  className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#1c120b]/12 bg-white text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Mode Switcher: Shortlist List vs Side-by-Side Comparison */}
            {count > 0 ? (
              <div className="border-b border-[#1c120b]/10 bg-[#fffaf3]/85 px-5 py-3 sm:px-6">
                <div
                  role="tablist"
                  aria-label="Shortlist view mode"
                  className="inline-flex w-full rounded-lg border border-[#1c120b]/12 bg-white p-1 sm:w-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "shortlist"}
                    onClick={() => setViewMode("shortlist")}
                    className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md px-3.5 py-1.5 font-display text-xs font-semibold tracking-[0.04em] uppercase transition-colors sm:flex-initial ${
                      viewMode === "shortlist"
                        ? "bg-[#d94f00] text-white"
                        : "text-[#1c120b]/75 hover:text-[#1c120b]"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    <span>Selected ({count})</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "compare"}
                    onClick={() => setViewMode("compare")}
                    className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md px-3.5 py-1.5 font-display text-xs font-semibold tracking-[0.04em] uppercase transition-colors sm:flex-initial ${
                      viewMode === "compare"
                        ? "bg-[#d94f00] text-white"
                        : "text-[#1c120b]/75 hover:text-[#1c120b]"
                    }`}
                  >
                    <Columns2 className="h-3.5 w-3.5" />
                    <span>Compare Specs</span>
                  </button>
                </div>
              </div>
            ) : null}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {selectedProjects.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1c120b]/10 bg-[#fff5ea] text-[#d94f00]">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#1c120b]">
                    Your project shortlist is empty
                  </h3>
                  <p className="mt-1.5 max-w-[38ch] text-sm leading-[1.6] text-[#1c120b]/75">
                    Add projects from the catalog to compare their technical architecture side-by-side or send a tailored inquiry.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      addProjects([
                        "devtrack-ai",
                        "windows-ipc-framework",
                        "linkforge",
                      ])
                    }
                    className="tactile-press mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[7px] border border-[#ff6b00]/45 bg-[#fff5ea] px-4 py-2 font-display text-xs font-semibold tracking-[0.04em] text-[#1c120b] uppercase hover:bg-[#ff6b00] hover:text-white"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Top 3 Flagship Builds</span>
                  </button>
                </div>
              ) : viewMode === "shortlist" ? (
                <div className="space-y-3.5">
                  {selectedProjects.map((project) => (
                    <div
                      key={project.id}
                      className="rounded-xl border border-[#1c120b]/12 bg-white p-4 shadow-[0_12px_30px_-16px_rgba(28,18,11,0.14)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-[#1c120b] px-2 py-0.5 font-display text-[11px] font-semibold tabular-nums text-white">
                              {project.index}
                            </span>
                            <span className="text-xs font-medium text-[#d94f00]">
                              {project.category}
                            </span>
                          </div>
                          <h3 className="font-display text-base font-semibold text-[#1c120b]">
                            {project.title}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeProject(project.id)}
                          aria-label={`Remove ${project.title} from shortlist`}
                          className="tactile-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#1c120b]/10 bg-[#fffaf3] text-[#1c120b]/70 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-2 text-sm leading-[1.55] text-[#1c120b]/75">
                        {project.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#1c120b]/10 bg-[#fff7ed] px-2 py-0.5 text-[11px] font-medium text-[#1c120b]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#1c120b]/8 pt-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#1c120b]/12 bg-[#fff7ed] px-3 py-1 text-xs font-medium text-[#1c120b] hover:border-[#ff6b00] hover:text-[#d94f00]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#ff6b00]" />
                          <span>Source Repo</span>
                        </a>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-emerald-600/20 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-100"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : null}

                        {!project.detailHref.startsWith("http") ? (
                          <Link
                            href={project.detailHref}
                            onClick={closeSheet}
                            className="ml-auto inline-flex min-h-[38px] items-center gap-1 font-display text-xs font-semibold tracking-[0.04em] text-[#d94f00] uppercase hover:text-[#ff6b00]"
                          >
                            <span>{project.detailLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Side-by-Side Architecture Comparison Table */
                <div className="overflow-x-auto rounded-xl border border-[#1c120b]/12 bg-white">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#1c120b]/10 bg-[#fff5ea]">
                        <th className="w-28 p-3 font-display font-semibold text-[#1c120b] uppercase">
                          Spec
                        </th>
                        {selectedProjects.map((project) => (
                          <th
                            key={project.id}
                            className="p-3 font-display text-sm font-semibold text-[#1c120b]"
                          >
                            {project.title}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1c120b]/10">
                      <tr>
                        <td className="p-3 font-semibold text-[#1c120b]/75">Domain</td>
                        {selectedProjects.map((project) => (
                          <td key={project.id} className="p-3 text-[#1c120b]">
                            {project.category}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-[#1c120b]/75">Stack</td>
                        {selectedProjects.map((project) => (
                          <td key={project.id} className="p-3">
                            <div className="flex flex-wrap gap-1">
                              {project.techStack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded border border-[#1c120b]/10 bg-[#fff7ed] px-1.5 py-0.5 text-[11px] font-medium text-[#1c120b]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-[#1c120b]/75">Architecture</td>
                        {selectedProjects.map((project) => (
                          <td key={project.id} className="p-3 leading-relaxed text-[#1c120b]/80">
                            {project.architectureSummary}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-[#1c120b]/75">Highlights</td>
                        {selectedProjects.map((project) => (
                          <td key={project.id} className="p-3">
                            <ul className="space-y-1 text-[#1c120b]/80">
                              {project.highlights.slice(0, 3).map((item) => (
                                <li key={item} className="flex items-start gap-1.5">
                                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#ff6b00]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-[#1c120b]/75">Deployment</td>
                        {selectedProjects.map((project) => (
                          <td key={project.id} className="p-3">
                            {project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#d94f00] hover:underline"
                              >
                                <span>Live App</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-medium text-[#1c120b] hover:text-[#d94f00]"
                              >
                                <span>GitHub Repo</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            {selectedProjects.length > 0 ? (
              <div className="flex flex-col gap-2.5 border-t border-[#1c120b]/10 bg-white/95 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="tactile-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-[#1c120b]/15 bg-[#fff7ed] px-4 py-2 font-display text-xs font-semibold tracking-[0.04em] text-[#1c120b] uppercase hover:border-[#ff6b00]"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#ff6b00]" />
                      <span>Copy Summary</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleInquireSelected}
                  className="tactile-press drone-cta-cyan inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[6px] px-5 py-2.5 font-display text-xs font-semibold tracking-[0.06em] uppercase sm:flex-initial"
                >
                  <span>Inquire About Selected ({selectedProjects.length})</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
