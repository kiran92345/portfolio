"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-bgSecondary/40 border-y border-glassBorder">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
            Technical Proficiency
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-textMain tracking-tight">
            Languages & Core Competencies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-surface glass-surface-interactive p-5 rounded-2xl border border-glassBorder flex flex-col justify-between"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-textMain">{skill.name}</span>
                <span className="text-[11px] font-mono text-primary px-2.5 py-0.5 rounded bg-primary/10 border border-primary/20">
                  {skill.category}
                </span>
              </div>
              <div className="w-full h-2 bg-bgSecondary rounded-full overflow-hidden border border-glassBorder">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-primary via-accent to-purple-400 rounded-full shadow-buttonGlow"
                />
              </div>
              <div className="flex justify-end mt-2">
                <span className="text-[10px] font-mono text-textMuted">{skill.level}% Proficiency</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
