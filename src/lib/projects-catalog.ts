import { AdditionalRepoProject, SITE_CONFIG } from "@/config/site";

export type CatalogFilterGroup = "all" | "fullstack" | "systems" | "extension";

export interface CatalogProject {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: Exclude<CatalogFilterGroup, "all">;
  accent: "saas" | "systems" | "architecture" | "extension";
  previewImage: string;
  previewSpec: string;
  isDemoTile: boolean;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl: string;
  primaryHref: string;
  detailHref: string;
  detailLabel: string;
  architectureSummary: string;
  previewBadges: string[];
}

function mapRepoItem(p: AdditionalRepoProject): CatalogProject {
  const liveUrl = p.liveUrl ?? "";
  return {
    id: p.id,
    index: p.index,
    title: p.title,
    category: p.category,
    filterGroup: p.filterGroup,
    accent: p.filterGroup === "extension" ? "extension" : p.filterGroup === "systems" ? "systems" : "architecture",
    previewImage: p.previewImage,
    previewSpec: p.previewSpec,
    isDemoTile: Boolean(p.isDemoTile),
    tagline: p.category,
    description: p.description,
    highlights: p.highlights,
    techStack: p.techStack,
    repoUrl: p.repoUrl,
    liveUrl,
    primaryHref: liveUrl || p.repoUrl,
    detailHref: "/#projects",
    detailLabel: "View Details",
    architectureSummary: p.description,
    previewBadges: p.highlights.slice(0, 2).map((h) => h.replace(/\.$/, "")),
  };
}

export function getAllCatalogProjects(): CatalogProject[] {
  const flagship: CatalogProject[] = SITE_CONFIG.projects.map((p) => ({
    id: p.id,
    index: p.index,
    title: p.title,
    category: p.category,
    filterGroup: p.filterGroup,
    accent: p.aesthetic,
    previewImage: p.previewImage,
    previewSpec: p.previewSpec,
    isDemoTile: false,
    tagline: p.tagline,
    description: p.description,
    highlights: p.highlights,
    techStack: p.techStack,
    repoUrl: p.repoUrl,
    liveUrl: p.liveUrl,
    primaryHref: p.liveUrl || p.repoUrl,
    detailHref: `/projects/${p.slug}`,
    detailLabel: "Case Study",
    architectureSummary: p.caseStudy.architectureSummary,
    previewBadges: p.highlights.slice(0, 2).map((h) => h.replace(/\.$/, "")),
  }));

  const additional = (SITE_CONFIG.additionalProjects as AdditionalRepoProject[]).map(mapRepoItem);
  const demoTiles = (SITE_CONFIG.demoProjects as AdditionalRepoProject[]).map(mapRepoItem);

  return [...flagship, ...additional, ...demoTiles];
}
