"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "ghost" | "glow";
  children: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  target?: string;
}

export function Button({
  variant = "primary",
  children,
  icon,
  href,
  target,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-medium tracking-wide transition-all duration-300 select-none cursor-pointer";

  const variants = {
    primary:
      "relative bg-gradient-to-r from-primary to-accent text-bgDark font-semibold shadow-buttonGlow hover:shadow-accentGlow hover:brightness-110 active:scale-[0.98]",

    secondary:
      "glass-surface text-textMain hover:border-primary/40 hover:text-primary hover:bg-bgSecondary/80 active:scale-[0.98]",

    ghost:
      "text-textMuted hover:text-textMain hover:bg-white/5 active:scale-[0.98]",

    glow:
      "relative bg-bgSecondary text-textMain border border-glassBorder hover:border-primary/50 shadow-glass hover:shadow-buttonGlow active:scale-[0.98] group overflow-hidden",
  };

  const content = (
    <>
      {variant === "glow" && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-shimmer bg-[length:200%_100%] pointer-events-none" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">
            {icon}
          </span>
        )}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        whileHover={{ y: -1 }}
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -1 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
}
