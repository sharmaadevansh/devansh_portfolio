import { AdditionalRepoProject, SITE_CONFIG } from "@/config/site";

export type CatalogFilterGroup = "all" | "fullstack" | "systems" | "extension";

export interface CatalogProject {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: Exclude<CatalogFilterGroup, "all">;
  accent: "saas" | "systems" | "architecture" | "extension";
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
  detailHref: string;
  detailLabel: string;
  architectureSummary: string;
  previewBadges: string[];
}

export function getAllCatalogProjects(): CatalogProject[] {
  const flagship: CatalogProject[] = SITE_CONFIG.projects.map((p) => ({
    id: p.id,
    index: p.index,
    title: p.title,
    category: p.category,
    filterGroup: p.filterGroup,
    accent: p.aesthetic,
    tagline: p.tagline,
    description: p.description,
    highlights: p.highlights,
    techStack: p.techStack,
    repoUrl: p.repoUrl,
    liveUrl: p.liveUrl,
    detailHref: `/projects/${p.slug}`,
    detailLabel: "Case Study",
    architectureSummary: p.caseStudy.architectureSummary,
    previewBadges: p.highlights.slice(0, 2).map((h) => h.replace(/\.$/, "")),
  }));

  const additional: CatalogProject[] = (
    SITE_CONFIG.additionalProjects as AdditionalRepoProject[]
  ).map((p) => ({
    id: p.id,
    index: p.index,
    title: p.title,
    category: p.category,
    filterGroup: p.filterGroup,
    accent: p.filterGroup === "extension" ? "extension" : "architecture",
    tagline: p.category,
    description: p.description,
    highlights: p.highlights,
    techStack: p.techStack,
    repoUrl: p.repoUrl,
    liveUrl: p.liveUrl ?? "",
    detailHref: "/#projects",
    detailLabel: "View Repo",
    architectureSummary: p.description,
    previewBadges: p.highlights.slice(0, 2).map((h) => h.replace(/\.$/, "")),
  }));

  return [...flagship, ...additional];
}
