"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FolderGit2,
  GitBranch,
  Globe,
  Kanban,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SITE_CONFIG } from "@/config/site";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MagneticButton } from "@/components/ui/MagneticButton";

const PLATFORMS = [
  {
    id: "github",
    name: "GitHub",
    role: "Repository metadata, commits & language index",
    endpoint: "REST /repos + async Axios fetch",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    role: "Problem solving progress & topic tracking",
    endpoint: "Normalized stats connector",
  },
  {
    id: "codeforces",
    name: "Codeforces",
    role: "Contest submissions & rating activity feed",
    endpoint: "Async REST polling",
  },
  {
    id: "codechef",
    name: "CodeChef",
    role: "Competitive practice streak & profile sync",
    endpoint: "Express aggregator route",
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    role: "DSA practice breakdown & activity aggregation",
    endpoint: "Unified Context store",
  },
] as const;

const CHART_CAPABILITY_DATA = [
  { platform: "GitHub", endpoints: 3, modules: 4 },
  { platform: "LeetCode", endpoints: 2, modules: 3 },
  { platform: "Codeforces", endpoints: 2, modules: 3 },
  { platform: "CodeChef", endpoints: 2, modules: 2 },
  { platform: "GfG", endpoints: 2, modules: 2 },
];

const SAMPLE_REPOS = [
  { name: "devtrack-analytics-client", tech: "React.js", priority: "Active", category: "Frontend" },
  { name: "devtrack-rest-aggregator", tech: "Express.js", priority: "Core", category: "Backend" },
  { name: "multi-platform-schema", tech: "MongoDB", priority: "Core", category: "Database" },
];

const SAMPLE_TASKS = [
  {
    title: "Platform REST Connectors",
    priority: "High",
    label: "Express + Axios",
    deadline: "Milestone 01",
  },
  {
    title: "Repository Search & Sort",
    priority: "Medium",
    label: "React Context",
    deadline: "Milestone 02",
  },
  {
    title: "Analytics View Composition",
    priority: "High",
    label: "Recharts",
    deadline: "Milestone 03",
  },
];

const emptySubscribe = () => () => {};

function useHasMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function DevTrackShowcase() {
  const project = SITE_CONFIG.projects[0];
  const [activeTab, setActiveTab] = useState<"sync" | "repos" | "tracker">("sync");
  const [selectedPlatformId, setSelectedPlatformId] = useState<string>("github");
  const [repoQuery, setRepoQuery] = useState("");
  const [repoSort, setRepoSort] = useState<"asc" | "desc">("asc");
  const chartMounted = useHasMounted();

  const selectedPlatform =
    PLATFORMS.find((p) => p.id === selectedPlatformId) ?? PLATFORMS[0];

  const filteredRepos = useMemo(() => {
    const q = repoQuery.trim().toLowerCase();
    const list = SAMPLE_REPOS.filter(
      (repo) =>
        repo.name.toLowerCase().includes(q) ||
        repo.tech.toLowerCase().includes(q) ||
        repo.category.toLowerCase().includes(q)
    );
    return [...list].sort((a, b) =>
      repoSort === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
  }, [repoQuery, repoSort]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="project-devtrack-title"
    >
      <GlassPanel variant="strong" className="p-5 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative & Engineering Highlights */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[5px] bg-[#ff6b00] px-3 py-1 font-display text-[11px] font-semibold tabular-nums text-white uppercase">
                  Project {project.index}
                </span>
                <span className="rounded-[5px] border border-[#1c120b]/12 bg-[#fff7ed] px-3 py-1 font-sans text-[11px] font-medium text-[#1c120b]">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-devtrack-title"
                className="font-display text-2xl font-semibold tracking-[-0.015em] text-[#1c120b] sm:text-3xl"
              >
                <a
                  href={project.liveUrl || project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#d94f00]"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#ff6b00]" />
                </a>
              </h3>

              <p className="text-pretty text-sm leading-[1.65] text-[#1c120b]/78 sm:text-base">
                {project.description}
              </p>

              <ul className="space-y-2 pt-1">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1c120b]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6b00]" />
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
                    className="rounded-md border border-[#1c120b]/12 bg-[#fff7ed] px-2.5 py-1 font-sans text-[11px] font-medium text-[#1c120b]"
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

          {/* Interactive SaaS Workspace Preview */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#1c120b]/12 bg-white shadow-[0_24px_60px_-18px_rgba(28,18,11,0.16)]">
              {/* SaaS Top Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c120b]/10 bg-[#fff7ed] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff7b54]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffb347]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b00]" />
                  <span className="ml-2 font-sans text-xs font-semibold text-[#1c120b]">
                    DevTrack.AI · SaaS Dashboard Blueprint
                  </span>
                </div>
                <span className="rounded-full bg-[#ff6b00]/12 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#d94f00]">
                  Interactive Preview
                </span>
              </div>

              {/* Workspace Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto border-b border-[#1c120b]/10 px-4 py-2.5">
                {(
                  [
                    { id: "sync", label: "5-Platform Sync", icon: BarChart3 },
                    { id: "repos", label: "Repo Explorer", icon: FolderGit2 },
                    { id: "tracker", label: "Project Tracker", icon: Kanban },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`tactile-press inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-md px-3.5 py-1.5 font-display text-xs font-medium ${
                        active
                          ? "bg-[#1c120b] text-white"
                          : "text-[#1c120b]/75 hover:bg-[#fff7ed] hover:text-[#d94f00]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Workspace Body */}
              <div className="flex-1 p-4 sm:p-5">
                {activeTab === "sync" ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {PLATFORMS.map((platform) => {
                        const isSelected = platform.id === selectedPlatform.id;
                        return (
                          <button
                            key={platform.id}
                            type="button"
                            onClick={() => setSelectedPlatformId(platform.id)}
                            className={`tactile-press min-h-[40px] rounded-md border px-3 py-1.5 font-sans text-[11px] font-medium ${
                              isSelected
                                ? "border-[#d94f00] bg-[#d94f00] text-white shadow-xs"
                                : "border-[#1c120b]/12 bg-white text-[#1c120b] hover:border-[#ff6b00]"
                            }`}
                          >
                            {platform.name}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid gap-3 rounded-lg border border-[#1c120b]/10 bg-[#fff7ed] p-3.5 sm:grid-cols-2">
                      <div>
                        <p className="text-eyebrow font-display text-[11px] font-medium text-[#1c120b]/70 uppercase">
                          Active Platform Connector
                        </p>
                        <p className="mt-1 font-display text-base font-semibold text-[#1c120b]">
                          {selectedPlatform.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#1c120b]/75">{selectedPlatform.role}</p>
                      </div>
                      <div className="flex flex-col justify-between rounded-md border border-[#1c120b]/10 bg-white p-2.5">
                        <span className="text-eyebrow font-display text-[11px] font-medium text-[#1c120b]/70 uppercase">
                          Data Pipeline
                        </span>
                        <span className="mt-1 font-sans text-xs font-semibold text-[#d94f00]">
                          {selectedPlatform.endpoint}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#1c120b]/10 bg-white p-3.5">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-sans text-[11px] font-semibold text-[#1c120b]">
                          Recharts Integration Blueprint (REST Adapters &amp; UI Widgets)
                        </span>
                        <span className="font-sans text-[11px] font-medium text-[#1c120b]/65">
                          Context + Axios
                        </span>
                      </div>
                      <div className="h-[180px] w-full min-w-0">
                        {chartMounted ? (
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={CHART_CAPABILITY_DATA}
                              margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(28,18,11,0.08)" />
                              <XAxis
                                dataKey="platform"
                                tick={{ fill: "#1c120b", fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                              />
                              <YAxis
                                tick={{ fill: "#1c120b", fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                                allowDecimals={false}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "#ffffff",
                                  border: "1px solid rgba(28,18,11,0.14)",
                                  borderRadius: "8px",
                                  fontSize: "12px",
                                  color: "#1c120b",
                                }}
                              />
                              <Bar
                                dataKey="endpoints"
                                name="REST Adapters"
                                fill="#d94f00"
                                radius={[4, 4, 0, 0]}
                              />
                              <Bar
                                dataKey="modules"
                                name="UI Widgets"
                                fill="#ff9f1c"
                                radius={[4, 4, 0, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="h-full w-full animate-pulse rounded-md bg-[#fff7ed]" />
                        )}
                      </div>
                    </div>
                  </div>
                ) : null}

                {activeTab === "repos" ? (
                  <div className="space-y-3.5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#1c120b]/55" />
                        <input
                          type="text"
                          value={repoQuery}
                          onChange={(e) => setRepoQuery(e.target.value)}
                          placeholder="Search modules by name or stack…"
                          aria-label="Filter sample repository structure"
                          className="h-11 w-full rounded-md border border-[#1c120b]/15 bg-white pr-3 pl-9 text-base text-[#1c120b] placeholder:text-[#1c120b]/50 sm:text-sm"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setRepoSort((prev) => (prev === "asc" ? "desc" : "asc"))
                        }
                        className="tactile-press inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-[#1c120b]/15 bg-white px-3.5 font-sans text-xs font-medium text-[#1c120b] hover:border-[#ff6b00]"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#ff6b00]" />
                        <span>Sort: {repoSort === "asc" ? "A → Z" : "Z → A"}</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {filteredRepos.length > 0 ? (
                        filteredRepos.map((repo) => (
                          <div
                            key={repo.name}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1c120b]/10 bg-[#fff7ed] px-3.5 py-3"
                          >
                            <div className="flex items-center gap-2.5">
                              <GitBranch className="h-4 w-4 text-[#d94f00]" />
                              <div>
                                <p className="font-sans text-xs font-semibold text-[#1c120b]">
                                  {repo.name}
                                </p>
                                <p className="text-[11px] text-[#1c120b]/65">{repo.category}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="rounded border border-[#1c120b]/10 bg-white px-2 py-0.5 font-sans text-[11px] font-medium text-[#1c120b]">
                                {repo.tech}
                              </span>
                              <span className="rounded bg-[#ff6b00]/15 px-2 py-0.5 font-sans text-[11px] font-semibold text-[#d94f00]">
                                {repo.priority}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="rounded-lg border border-dashed border-[#1c120b]/20 py-6 text-center text-xs text-[#1c120b]/70">
                          No architecture entries match &ldquo;{repoQuery}&rdquo;.
                        </p>
                      )}
                    </div>
                  </div>
                ) : null}

                {activeTab === "tracker" ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#1c120b]/70">
                      <span>Project Tracking Schema (Priorities · Labels · Deadlines)</span>
                      <span className="font-sans text-[11px] font-medium">MongoDB Model</span>
                    </div>
                    {SAMPLE_TASKS.map((task) => (
                      <div
                        key={task.title}
                        className="flex flex-col gap-2 rounded-lg border border-[#1c120b]/10 bg-[#fff7ed] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#1c120b]">{task.title}</p>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded bg-white px-2 py-0.5 font-sans text-[11px] font-medium text-[#1c120b] ring-1 ring-[#1c120b]/10">
                              {task.label}
                            </span>
                            <span className="font-sans text-[11px] text-[#1c120b]/65">
                              {task.deadline}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`self-start rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold sm:self-center ${
                            task.priority === "High"
                              ? "bg-[#d94f00] text-white"
                              : "border border-[#1c120b]/15 bg-white text-[#1c120b]"
                          }`}
                        >
                          {task.priority} Priority
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </GlassPanel>
    </motion.article>
  );
}
