"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Terminal, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Subtle Radial Gradient background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start space-y-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-primary text-xs font-mono border border-primary/20">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Available for Software Engineering Roles
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-textMain leading-[1.1]">
            Hello, I&apos;m <br />
            <span className="bg-gradient-to-r from-primary via-accent to-purple-400 bg-clip-text text-transparent">
              {PORTFOLIO_DATA.personal.name}
            </span>
          </h1>

          {/* Subtitle / Roles */}
          <div className="flex items-center gap-2 text-lg sm:text-xl font-mono text-textMuted">
            <Terminal className="w-5 h-5 text-primary" />
            <span>Computer Science Undergrad & Web Developer</span>
          </div>

          <p className="text-textMuted max-w-xl text-base leading-relaxed">
            {PORTFOLIO_DATA.personal.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-primary text-bgDark font-semibold text-sm hover:bg-primary/90 transition-all flex items-center gap-2 shadow-glow"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-xl glass-panel text-textMain font-medium text-sm hover:border-primary/40 transition-all flex items-center gap-2 border border-glassBorder"
            >
              <Download className="w-4 h-4 text-primary" /> Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-6 border-t border-glassBorder w-full">
            <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noreferrer" className="text-textMuted hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="text-textMuted hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="text-textMuted hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Code Snippet / Profile Graphic Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 w-full"
        >
          <div className="glass-panel rounded-2xl p-6 relative overflow-hidden border border-glassBorder shadow-glass">
            <div className="flex items-center gap-2 pb-4 border-b border-glassBorder mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs font-mono text-textMuted ml-2">developer.config.ts</span>
            </div>
            <pre className="font-mono text-xs text-textMuted overflow-x-auto leading-relaxed">
              <code>
                <span className="text-accent">const</span> <span className="text-primary">developer</span> = &#123;<br />
                &nbsp;&nbsp;name: <span className="text-success">&quot;Kiran Tej&quot;</span>,<br />
                &nbsp;&nbsp;education: <span className="text-success">&quot;B.Tech CSE&quot;</span>,<br />
                &nbsp;&nbsp;coreSkills: [<span className="text-success">&quot;Python&quot;</span>, <span className="text-success">&quot;JavaScript&quot;</span>, <span className="text-success">&quot;C&quot;</span>],<br />
                &nbsp;&nbsp;focus: [<span className="text-success">&quot;Web Apps&quot;</span>, <span className="text-success">&quot;AI Integrations&quot;</span>],<br />
                &nbsp;&nbsp;seeking: <span className="text-success">&quot;Entry-level Software Engineering Roles&quot;</span><br />
                &#125;;
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
