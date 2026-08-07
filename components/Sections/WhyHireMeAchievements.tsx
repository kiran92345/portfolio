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
    <section id="why-hire" className="py-24 px-6 bg-bgSecondary/20 border-t border-glassBorder">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
            Value Proposition
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-textMain">
            Why Hire Mudipalli Kiran Tej?
          </h3>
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
                className="glass-panel p-6 rounded-2xl border border-glassBorder hover:border-primary/40 transition-all flex items-start gap-4"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-textMain mb-1">{item.title}</h4>
                  <p className="text-sm text-textMuted leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Notable Achievements Banner */}
        <div className="glass-panel p-8 rounded-2xl border border-glassBorder bg-gradient-to-r from-bgSecondary/60 via-bgDark to-bgSecondary/60">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-yellow-400" />
            <h4 className="text-xl font-bold text-textMain">Key Milestones & Recognitions</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.achievements.map((achieve, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Check className="w-4 h-4 text-success" />
                  <span>{achieve.title}</span>
                </div>
                <p className="text-xs text-textMuted leading-relaxed pl-6">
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
