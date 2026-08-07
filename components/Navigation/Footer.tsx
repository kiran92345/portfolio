"use client";

import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 bg-bgDark border-t border-glassBorder py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand / Copyright */}
        <div>
          <h3 className="text-lg font-bold text-textMain tracking-tight">
            Mudipalli Kiran Tej
          </h3>
          <p className="text-xs font-mono text-textMuted mt-1">
            Computer Science Undergraduate & Full-Stack Web Developer
          </p>
          <p className="text-xs text-textMuted/60 mt-3">
            © {new Date().getFullYear()} Mudipalli Kiran Tej. Built with Next.js 14, Tailwind CSS & Framer Motion.
          </p>
        </div>

        {/* Social Links & Back to Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl glass-panel text-textMuted hover:text-primary hover:border-primary/40 transition-all border border-glassBorder"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl glass-panel text-textMuted hover:text-primary hover:border-primary/40 transition-all border border-glassBorder"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              className="p-2.5 rounded-xl glass-panel text-textMuted hover:text-primary hover:border-primary/40 transition-all border border-glassBorder"
              aria-label="Email Kiran"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl glass-panel text-primary border border-primary/20 hover:border-primary/60 hover:bg-primary/10 transition-all"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
