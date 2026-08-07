"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/UI/Button";
import Aurora from "@/components/UI/Aurora";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-6 overflow-hidden">
      {/* Aurora Ambient Shader Wave Layer */}
      <Aurora
        colorStops={["#38BDF8", "#8B5CF6", "#6366F1"]}
        amplitude={1}
        blend={0.5}
        speed={1.2}
      />

      {/* Background Dot Matrix Pattern */}
      <div className="absolute inset-0 dot-grid-pattern pointer-events-none" />

      {/* Subtle Ambient Radial Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[140px] animate-pulseGlow pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[350px] h-[350px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-surface text-textMuted text-xs font-mono mb-8 border border-white/10 shadow-glass"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
          </span>
          <span className="text-textMain font-medium">Available for Software Roles</span>
        </motion.div>

        {/* Minimal Hero Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-textMain leading-[1.08] max-w-4xl"
        >
          Designing & Engineering <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-textMain via-primary to-accent bg-clip-text text-transparent">
            Modern Software Systems
          </span>
        </motion.h1>

        {/* Subtitle / Role */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-textMuted max-w-2xl font-sans leading-relaxed"
        >
          I&apos;m <span className="text-textMain font-semibold">{PORTFOLIO_DATA.personal.name}</span>, a Computer Science undergraduate crafting high-performance web tools, AI-driven applications, and sleek UI components.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <Button variant="primary" href="#projects" icon={<ArrowUpRight className="w-4 h-4" />}>
            Explore Projects
          </Button>

          <Button variant="glow" href="/resume.pdf" target="_blank" icon={<Download className="w-4 h-4 text-primary" />}>
            Resume
          </Button>

          <Button variant="secondary" href="#contact">
            Get In Touch
          </Button>
        </motion.div>

        {/* Minimal Tech Tag Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-6 mt-16 pt-8 border-t border-glassBorder text-textMuted text-xs font-mono"
        >
          <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Github className="w-4 h-4" /> <span>GitHub</span>
          </a>
          <span className="text-white/10">•</span>
          <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Linkedin className="w-4 h-4" /> <span>LinkedIn</span>
          </a>
          <span className="text-white/10">•</span>
          <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-4 h-4" /> <span>Email</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
