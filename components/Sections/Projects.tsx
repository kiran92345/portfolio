"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Code2, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
          Selected Works
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-textMain tracking-tight">
          Featured Engineering Projects
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PORTFOLIO_DATA.projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-surface glass-surface-interactive rounded-2xl p-7 flex flex-col justify-between border border-glassBorder group relative"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  {project.id === "code-flow" ? (
                    <Code2 className="w-5 h-5" />
                  ) : (
                    <Sparkles className="w-5 h-5 text-accent" />
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-textMuted hover:text-textMain hover:bg-white/5 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-textMuted hover:text-primary hover:bg-white/5 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-textMain mb-1 tracking-tight">
                {project.title}
              </h3>
              <p className="text-xs font-mono text-primary mb-3">{project.subtitle}</p>
              <p className="text-textMuted text-sm leading-relaxed mb-6 font-sans">
                {project.description}
              </p>
            </div>

            {/* Bottom Tech Tags & Action */}
            <div className="pt-5 border-t border-glassBorder flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-textMuted border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-textMain group-hover:text-primary flex items-center gap-1 transition-colors"
              >
                Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
