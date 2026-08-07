"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Check, Copy } from "lucide-react";
import confetti from "canvas-confetti";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 5000);
  };

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto border-t border-glassBorder">
      <div className="text-center mb-16">
        <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2">Get In Touch</h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-textMain">Let&apos;s Build Something Together</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-glassBorder space-y-6">
            {/* Email Card */}
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-textMuted font-mono">Email</p>
                  <a
                    href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                    className="text-sm text-textMain font-medium hover:text-primary transition-colors block break-all"
                  >
                    {PORTFOLIO_DATA.personal.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(PORTFOLIO_DATA.personal.email, "email")}
                className="p-2 text-textMuted hover:text-primary transition-colors"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-accent/10 text-accent border border-accent/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-textMuted font-mono">Phone</p>
                  <p className="text-sm text-textMain font-medium">{PORTFOLIO_DATA.personal.phone}</p>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard(PORTFOLIO_DATA.personal.phone, "phone")}
                className="p-2 text-textMuted hover:text-accent transition-colors"
                title="Copy Phone"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-success/10 text-success border border-success/20">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-textMuted font-mono">Location</p>
                <p className="text-sm text-textMain font-medium">{PORTFOLIO_DATA.personal.location}</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-glassBorder">
            <p className="text-xs text-textMuted leading-relaxed">
              ⚡ Open for Software Engineering roles, Frontend/Full-Stack internships, and AI collaboration opportunities.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl border border-glassBorder space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono text-textMuted mb-2">NAME</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full bg-bgSecondary border border-glassBorder rounded-xl px-4 py-3 text-sm text-textMain focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-textMuted mb-2">EMAIL</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full bg-bgSecondary border border-glassBorder rounded-xl px-4 py-3 text-sm text-textMain focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-textMuted mb-2">MESSAGE</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Hi Kiran, I'd like to discuss an opportunity..."
                className="w-full bg-bgSecondary border border-glassBorder rounded-xl px-4 py-3 text-sm text-textMain focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitted}
              className="w-full py-3.5 bg-primary text-bgDark font-semibold rounded-xl text-sm hover:bg-primary/90 transition-all shadow-glow flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitted ? (
                <>
                  <Check className="w-4 h-4 text-bgDark" /> Message Sent Successfully!
                </>
              ) : (
                <>
                  Send Message <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
