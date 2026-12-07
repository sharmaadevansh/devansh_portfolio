import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-[100svh] flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsMatrix />
        <ProjectsSection />
        <AchievementsSection />
        <CredentialsSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
