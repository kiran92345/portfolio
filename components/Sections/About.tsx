"use client";

import { motion } from "framer-motion";
import { User, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";
import GlassCard from "@/components/UI/GlassCard";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
          Engineering Mindset
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-textMain tracking-tight">
          About Mudipalli Kiran Tej
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Bio & Pillars */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <GlassCard className="h-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                <User className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-textMain tracking-tight">Background & Focus</h3>
            </div>

            <p className="text-textMuted text-sm leading-relaxed mb-6 font-sans">
              I am a Computer Science Engineering student based in <span className="text-textMain font-semibold">Chittoor, Andhra Pradesh</span>.
              My journey centers around developing responsive, interactive web applications and combining standard engineering principles with next-generation artificial intelligence.
            </p>

            <div className="space-y-3 pt-4 border-t border-glassBorder">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-textMuted font-sans">
                  <strong className="text-textMain">AI Systems & Prompt Engineering:</strong> Certified by IBM in Prompt Engineering, crafting strategic GenAI prompts and system interactions.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-xs text-textMuted font-sans">
                  <strong className="text-textMain">Full-Stack Execution:</strong> Hands-on experience building lightweight compilers like <span className="text-primary font-mono">CODE FLOW</span> and AI-driven applications like <span className="text-accent font-mono">DOC AI</span>.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <p className="text-xs text-textMuted font-sans">
                  <strong className="text-textMain">Core CS Competencies:</strong> Solid grounding in Python, C, Data Structures, OOP, and GitHub version control workflows.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Key Stats Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-surface glass-surface-interactive p-6 rounded-2xl border border-glassBorder flex flex-col justify-center items-center text-center group"
            >
              <span className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-textMain via-primary to-accent bg-clip-text text-transparent group-hover:scale-105 transition-transform">
                {stat.value}
              </span>
              <span className="text-xs font-mono text-textMuted mt-2">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
