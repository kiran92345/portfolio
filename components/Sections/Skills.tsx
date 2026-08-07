"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-bgSecondary/30 border-y border-glassBorder">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
            Technical Proficiency
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-textMain">
            Languages & Core Competencies
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="glass-panel p-5 rounded-xl border border-glassBorder flex flex-col justify-between hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-textMain">{skill.name}</span>
                <span className="text-xs font-mono text-primary px-2.5 py-0.5 rounded bg-primary/10 border border-primary/20">
                  {skill.category}
                </span>
              </div>
              <div className="w-full h-2.5 bg-bgSecondary rounded-full overflow-hidden border border-glassBorder">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full shadow-glow"
                />
              </div>
              <div className="flex justify-end mt-2">
                <span className="text-[11px] font-mono text-textMuted">{skill.level}% Mastery</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
