"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Sparkles, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Portfolio</h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-textMain">Featured Engineering Projects</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PORTFOLIO_DATA.projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-panel glass-card-hover rounded-2xl p-8 flex flex-col justify-between border border-glassBorder relative group"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20">
                  {project.id === "code-flow" ? <Code2 className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-textMuted hover:text-textMain hover:bg-white/5 transition-colors"
                    title="View Source Code"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg text-textMuted hover:text-primary hover:bg-primary/10 transition-colors"
                    title="Open Live Application"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <h4 className="text-2xl font-bold text-textMain mb-1 group-hover:text-primary transition-colors">
                {project.title}
              </h4>
              <p className="text-xs font-mono text-primary mb-4">{project.subtitle}</p>
              <p className="text-textMuted text-sm leading-relaxed mb-6">{project.description}</p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-glassBorder mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-bgSecondary text-textMuted border border-glassBorder"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-primary hover:text-bgDark text-textMain text-xs font-semibold font-mono transition-all border border-glassBorder flex items-center justify-center gap-2 group-hover:border-primary/50"
              >
                Launch Demo <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
