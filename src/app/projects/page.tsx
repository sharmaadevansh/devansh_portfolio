import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroProjectCartShowcase } from "@/components/projects/HeroProjectCartShowcase";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore verified GitHub projects and engineering case studies by Devansh Sharma.",
};

export default function ProjectsIndexPage() {
  return (
    <div id="top" className="flex min-h-[100svh] flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <HeroProjectCartShowcase />
        </div>
      </main>
      <Footer />
    </div>
  );
}
