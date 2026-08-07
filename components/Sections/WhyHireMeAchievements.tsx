"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Cpu, Target, Award, Check } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

const iconMap: Record<string, any> = {
  Sparkles,
  Zap,
  Cpu,
  Target,
};

export default function WhyHireMeAchievements() {
  return (
    <section id="why-hire" className="py-24 px-6 bg-bgSecondary/30 border-t border-glassBorder">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
            Value Proposition
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-textMain tracking-tight">
            Why Hire Mudipalli Kiran Tej?
          </h2>
        </div>

        {/* 4 Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {PORTFOLIO_DATA.whyHireMe.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-surface glass-surface-interactive p-6 rounded-2xl border border-glassBorder flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-textMain mb-1 tracking-tight">{item.title}</h3>
                  <p className="text-xs text-textMuted leading-relaxed font-sans">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Notable Achievements Banner */}
        <div className="glass-surface p-8 rounded-2xl border border-glassBorder bg-gradient-to-r from-bgSecondary/60 via-bgDark to-bgSecondary/60">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-yellow-400" />
            <h3 className="text-xl font-bold text-textMain tracking-tight">Key Milestones & Recognitions</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.achievements.map((achieve, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-primary font-mono">
                  <Check className="w-4 h-4 text-success" />
                  <span>{achieve.title}</span>
                </div>
                <p className="text-xs text-textMuted leading-relaxed pl-6 font-sans">
                  {achieve.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
