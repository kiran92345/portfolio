"use client";

import { useState } from "react";
import Navbar from "@/components/Navigation/Navbar";
import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import Skills from "@/components/Sections/Skills";
import Projects from "@/components/Sections/Projects";
import CertificatesEducation from "@/components/Sections/CertificatesEducation";
import WhyHireMeAchievements from "@/components/Sections/WhyHireMeAchievements";
import Contact from "@/components/Sections/Contact";
import Footer from "@/components/Navigation/Footer";
import ParticleBackground from "@/components/UI/ParticleBackground";
import CustomCursor from "@/components/UI/CustomCursor";
import CommandPalette from "@/components/UI/CommandPalette";

export default function Home() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <main className="min-h-screen bg-bgDark text-textMain selection:bg-primary selection:text-bgDark relative overflow-hidden">
      {/* Dynamic Visual FX */}
      <ParticleBackground />
      <CustomCursor />

      {/* Global Command Palette (Cmd+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      {/* Main App Navigation */}
      <Navbar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

      {/* Main Page Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <CertificatesEducation />
      <WhyHireMeAchievements />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
