import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectsSection } from "@/components/projects/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Featured engineering projects by Devansh Sharma: DevTrack.AI (Full-Stack SaaS) and Windows IPC Framework (Systems Programming).",
};

export default function ProjectsIndexPage() {
  return (
    <div id="top" className="flex min-h-[100svh] flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
