"use client";

import {HeaderSection} from "@/components/sections/header";
import {HeroSection} from "@/components/sections/hero";
import {ProjectsSection} from "@/components/sections/projects";
import {FooterSection} from "@/components/sections/footer";
import {SkillsSection} from "@/components/sections/skills";

export default function Home() {
  return (
    <main className="from-background to-muted/20 min-h-screen bg-gradient-to-b">
      <HeaderSection />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <FooterSection />
    </main>
  );
}
