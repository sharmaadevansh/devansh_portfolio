"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FolderGit2,
  GitBranch,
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
    layers: 3,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    role: "Problem solving progress & topic tracking",
    endpoint: "Normalized stats connector",
    layers: 4,
  },
  {
    id: "codeforces",
    name: "Codeforces",
    role: "Contest submissions & rating activity feed",
    endpoint: "Async REST polling",
    layers: 3,
  },
  {
    id: "codechef",
    name: "CodeChef",
    role: "Competitive practice streak & profile sync",
    endpoint: "Express aggregator route",
    layers: 2,
  },
  {
    id: "gfg",
    name: "GeeksforGeeks",
    role: "DSA practice breakdown & activity aggregation",
    endpoint: "Unified Context store",
    layers: 3,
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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="project-devtrack-title"
    >
      <GlassPanel variant="strong" className="p-5 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative & Engineering Highlights */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-700 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                  PROJECT {project.index}
                </span>
                <span className="rounded-full border border-slate-900/10 bg-white/85 px-3 py-1 font-mono text-[11px] font-medium text-slate-700">
                  {project.category}
                </span>
              </div>

              <h3
                id="project-devtrack-title"
                className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
              >
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {project.description}
              </p>

              <ul className="space-y-2 pt-1">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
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
                    className="rounded-lg border border-slate-900/10 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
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

          {/* Interactive SaaS Glass Workspace Preview */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white/80 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.22)] backdrop-blur-xl">
              {/* SaaS Top Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/8 bg-slate-50/80 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-700/70" />
                  <span className="ml-2 font-mono text-[11px] font-medium text-slate-600">
                    DevTrack.AI · SaaS UI Architecture
                  </span>
                </div>
                <span className="rounded-full border border-blue-700/20 bg-blue-700/8 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-800">
                  Interactive UI Blueprint
                </span>
              </div>

              {/* Workspace Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-900/8 px-4 py-2.5">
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
                      className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "bg-slate-950 text-white"
                          : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-950"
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
                    {/* Platform Selector Strip */}
                    <div className="flex flex-wrap gap-1.5">
                      {PLATFORMS.map((platform) => {
                        const isSelected = platform.id === selectedPlatform.id;
                        return (
                          <button
                            key={platform.id}
                            type="button"
                            onClick={() => setSelectedPlatformId(platform.id)}
                            className={`min-h-[34px] rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                              isSelected
                                ? "border-blue-700 bg-blue-700 text-white shadow-xs"
                                : "border-slate-900/10 bg-white text-slate-700 hover:border-blue-700/35"
                            }`}
                          >
                            {platform.name}
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Connector Detail */}
                    <div className="grid gap-3 rounded-xl border border-slate-900/8 bg-slate-50/75 p-3.5 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                          Active Platform Connector
                        </p>
                        <p className="mt-1 font-display text-base font-bold text-slate-950">
                          {selectedPlatform.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">{selectedPlatform.role}</p>
                      </div>
                      <div className="flex flex-col justify-between rounded-lg border border-slate-900/8 bg-white p-2.5">
                        <span className="font-mono text-[10px] text-slate-500 uppercase">
                          Data Pipeline
                        </span>
                        <span className="mt-1 font-mono text-xs font-medium text-blue-700">
                          {selectedPlatform.endpoint}
                        </span>
                      </div>
                    </div>

                    {/* Recharts Module Coverage Visualization */}
                    <div className="rounded-xl border border-slate-900/8 bg-white p-3.5">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-slate-700">
                          Recharts Integration Blueprint (Modules &amp; REST Handlers)
                        </span>
                        <span className="font-mono text-[10px] text-slate-500">
                          React Context + Axios
                        </span>
                      </div>
                      <div className="h-[180px] w-full min-w-0">
                        {chartMounted ? (
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={CHART_CAPABILITY_DATA}
                              margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(15,23,42,0.08)" />
                              <XAxis
                                dataKey="platform"
                                tick={{ fill: "#475569", fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                              />
                              <YAxis
                                tick={{ fill: "#64748b", fontSize: 11 }}
                                axisLine={false}
                                tickLine={false}
                                allowDecimals={false}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "rgba(255,255,255,0.95)",
                                  border: "1px solid rgba(15,23,42,0.1)",
                                  borderRadius: "10px",
                                  fontSize: "12px",
                                }}
                              />
                              <Bar
                                dataKey="endpoints"
                                name="REST Adapters"
                                fill="#1d4ed8"
                                radius={[5, 5, 0, 0]}
                              />
                              <Bar
                                dataKey="modules"
                                name="UI Widgets"
                                fill="#93c5fd"
                                radius={[5, 5, 0, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="h-full w-full animate-pulse rounded-lg bg-slate-100" />
                        )}
                      </div>
                    </div>
                  </div>
                ) : null}

                {activeTab === "repos" ? (
                  <div className="space-y-3.5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={repoQuery}
                          onChange={(e) => setRepoQuery(e.target.value)}
                          placeholder="Search modules by name or stack..."
                          aria-label="Filter sample repository structure"
                          className="h-10 w-full rounded-xl border border-slate-900/12 bg-white pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setRepoSort((prev) => (prev === "asc" ? "desc" : "asc"))
                        }
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-3 font-mono text-[11px] font-medium text-slate-700 hover:border-blue-700/35"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        <span>Sort: {repoSort === "asc" ? "A → Z" : "Z → A"}</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {filteredRepos.length > 0 ? (
                        filteredRepos.map((repo) => (
                          <div
                            key={repo.name}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/8 bg-slate-50/75 px-3.5 py-3"
                          >
                            <div className="flex items-center gap-2.5">
                              <GitBranch className="h-4 w-4 text-blue-700" />
                              <div>
                                <p className="font-mono text-xs font-semibold text-slate-900">
                                  {repo.name}
                                </p>
                                <p className="text-[11px] text-slate-500">{repo.category}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="rounded-md border border-slate-900/10 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700">
                                {repo.tech}
                              </span>
                              <span className="rounded-md bg-blue-700/10 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-800">
                                {repo.priority}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="rounded-xl border border-dashed border-slate-900/15 py-6 text-center text-xs text-slate-500">
                          No architecture entries match &ldquo;{repoQuery}&rdquo;.
                        </p>
                      )}
                    </div>
                  </div>
                ) : null}

                {activeTab === "tracker" ? (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Project Tracking Schema (Priorities · Labels · Deadlines)</span>
                      <span className="font-mono text-[10px]">MongoDB Document Model</span>
                    </div>
                    {SAMPLE_TASKS.map((task) => (
                      <div
                        key={task.title}
                        className="flex flex-col gap-2 rounded-xl border border-slate-900/8 bg-slate-50/80 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-slate-900">{task.title}</p>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] text-slate-700 ring-1 ring-slate-900/8">
                              {task.label}
                            </span>
                            <span className="font-mono text-[10px] text-slate-500">
                              {task.deadline}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`self-start rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold sm:self-center ${
                            task.priority === "High"
                              ? "bg-blue-700 text-white"
                              : "border border-slate-900/12 bg-white text-slate-700"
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
