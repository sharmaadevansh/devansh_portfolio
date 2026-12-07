import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyTemplate } from "@/components/projects/CaseStudyTemplate";
import { SITE_CONFIG } from "@/config/site";

const project = SITE_CONFIG.projects[1];
const otherProject = SITE_CONFIG.projects[0];

export const metadata: Metadata = {
  title: `${project.title} — Case Study`,
  description: project.description,
};

export default function WindowsIpcCaseStudyPage() {
  return (
    <div id="top" className="flex min-h-[100svh] flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <CaseStudyTemplate project={project} otherProject={otherProject} />
      </main>
      <Footer />
    </div>
  );
}
