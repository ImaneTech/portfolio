"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type ScanRevealProps = {
  children: ReactNode;
  color?: "amber" | "cyan";
  className?: string;
};

/**
 * Wraps a section's content: on first scroll-into-view, a thin bright line
 * sweeps once top-to-bottom while the content fades/slides in — a HUD
 * element booting up, not a generic scroll-reveal. One sweep per section.
 */
export default function ScanReveal({ children, color = "amber", className }: ScanRevealProps) {
  const reduceMotion = useReducedMotion();
  const varName = color === "cyan" ? "--cyan" : "--amber";

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`relative ${className ?? ""}`}>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 left-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, rgb(var(${varName})), transparent)`,
          boxShadow: `0 0 14px rgb(var(${varName}) / 0.85)`,
        }}
        initial={{ top: "0%", opacity: 0 }}
        whileInView={{ top: ["0%", "0%", "100%", "100%"], opacity: [0, 1, 1, 0] }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: "easeInOut", times: [0, 0.15, 0.85, 1] }}
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.12 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
