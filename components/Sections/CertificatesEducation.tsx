"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, CheckCircle } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function CertificatesEducation() {
  return (
    <section id="education" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education Timeline */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-textMain">Academic Roadmap</h3>
          </div>

          <div className="space-y-6 border-l-2 border-glassBorder pl-6 relative">
            {PORTFOLIO_DATA.education.map((item, idx) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="relative glass-panel p-6 rounded-xl border border-glassBorder hover:border-primary/40 transition-all"
              >
                <div className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-primary border-4 border-bgDark shadow-glow" />
                <span className="text-xs font-mono text-primary px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                  {item.period}
                </span>
                <h4 className="text-lg font-bold text-textMain mt-2">{item.degree}</h4>
                <p className="text-sm text-textMuted mt-1">
                  {item.institution}, {item.location}
                </p>
                <p className="text-xs font-mono text-success mt-3 font-semibold">{item.score}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Card Grid */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 rounded-xl bg-accent/10 text-accent border border-accent/20">
              <Award className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-textMain">Verified Credentials</h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {PORTFOLIO_DATA.certificates.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel p-5 rounded-xl border border-glassBorder flex justify-between items-center hover:border-accent/40 transition-all group"
              >
                <div>
                  <h4 className="text-sm font-semibold text-textMain group-hover:text-accent transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-textMuted mt-0.5">
                    {cert.issuer} • <span className="font-mono">{cert.date}</span>
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20 shrink-0">
                  <CheckCircle className="w-3.5 h-3.5" /> Verified
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
