import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DevTrackShowcase } from "@/components/projects/DevTrackShowcase";
import { WindowsIpcShowcase } from "@/components/projects/WindowsIpcShowcase";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 bg-white px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Featured Engineering"
          title="Two Distinct Abstractions. Zero Identical Templates."
          description="A full-stack developer analytics SaaS workspace alongside a low-level Windows C++ inter-process communication framework—each engineered with a dedicated visual language and full case study."
        />

        <h2 id="projects-heading" className="sr-only">
          Featured Projects
        </h2>

        <div className="space-y-10 lg:space-y-14">
          <DevTrackShowcase />
          <WindowsIpcShowcase />
        </div>
      </div>
    </section>
  );
}
