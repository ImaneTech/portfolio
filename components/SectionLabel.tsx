"use client";
import { motion } from "framer-motion";

export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <motion.p className="font-mono text-xs text-muted mb-6 flex items-center gap-2.5">
      <motion.span
        className="relative inline-block w-2.5 h-2.5 shrink-0"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <span className="absolute inset-0 rounded-full border border-amber/60" />
        <span className="absolute inset-[3px] rounded-full bg-amber glow-amber" />
      </motion.span>
      <span className="text-glow-amber">{children}</span>
    </motion.p>
  );
}
