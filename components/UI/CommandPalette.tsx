"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileCode,
  User,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
  Download,
  Sparkles,
  X,
  Code2,
  Check,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
          setQuery("");
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: "about",
      title: "Jump to About Section",
      subtitle: "Learn about Kiran's background & focus",
      icon: <User className="w-4 h-4 text-primary" />,
      action: () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "skills",
      title: "View Technical Skills",
      subtitle: "Python, JavaScript, Data Structures, etc.",
      icon: <FileCode className="w-4 h-4 text-accent" />,
      action: () => {
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "projects",
      title: "Explore Featured Projects",
      subtitle: "CODE FLOW & DOC AI applications",
      icon: <Code2 className="w-4 h-4 text-primary" />,
      action: () => {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "education",
      title: "Education & Certifications",
      subtitle: "VEMU Institute, IBM Prompt Eng, HackerRank",
      icon: <GraduationCap className="w-4 h-4 text-success" />,
      action: () => {
        document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "why-hire",
      title: "Why Hire Kiran Tej",
      subtitle: "Value proposition & coding achievements",
      icon: <Sparkles className="w-4 h-4 text-yellow-400" />,
      action: () => {
        document.getElementById("why-hire")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "contact",
      title: "Contact / Hire Kiran",
      subtitle: "Send a message or get contact details",
      icon: <Mail className="w-4 h-4 text-primary" />,
      action: () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "github",
      title: "Open GitHub Profile",
      subtitle: "kiran92345 repositories",
      icon: <Github className="w-4 h-4 text-textMuted" />,
      action: () => {
        window.open(PORTFOLIO_DATA.personal.github, "_blank");
        onClose();
      },
    },
    {
      id: "linkedin",
      title: "Open LinkedIn Profile",
      subtitle: "Connect with Mudipalli Kiran Tej",
      icon: <Linkedin className="w-4 h-4 text-blue-400" />,
      action: () => {
        window.open(PORTFOLIO_DATA.personal.linkedin, "_blank");
        onClose();
      },
    },
    {
      id: "copy-email",
      title: "Copy Email Address",
      subtitle: PORTFOLIO_DATA.personal.email,
      icon: copied ? <Check className="w-4 h-4 text-success" /> : <Mail className="w-4 h-4 text-accent" />,
      action: () => {
        navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
    },
  ];

  const filteredActions = actions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-bgDark/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-xl glass-panel rounded-2xl border border-glassBorder shadow-2xl overflow-hidden"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3 border-b border-glassBorder gap-3">
            <Search className="w-5 h-5 text-primary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent text-textMain placeholder-textMuted text-sm focus:outline-none"
              autoFocus
            />
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-textMuted hover:text-textMain hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Action List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filteredActions.length > 0 ? (
              filteredActions.map((item) => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-bgSecondary border border-glassBorder group-hover:border-primary/40 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-textMain group-hover:text-primary transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-textMuted">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-textMuted px-2 py-0.5 rounded bg-bgSecondary border border-glassBorder">
                    Select
                  </span>
                </button>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-textMuted font-mono">
                No matching command found for &quot;{query}&quot;
              </div>
            )}
          </div>

          {/* Footer status */}
          <div className="flex items-center justify-between px-4 py-2 bg-bgSecondary/60 border-t border-glassBorder text-[11px] font-mono text-textMuted">
            <span>Navigation Shortcut</span>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-bgDark border border-glassBorder">ESC to close</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
