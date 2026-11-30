"use client";

import { motion } from "framer-motion";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function Education() {
  const { lang } = useApp();
  const t = dict[lang].education;
  return (
    <section id="education" className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="amber">
        <SectionLabel>{t.label}</SectionLabel>
        <div className="space-y-6">
          {t.items.map((edu, idx) => (
            <div key={`${edu.school}-${idx}`} className="relative pl-6">
              <motion.span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-px bg-[rgb(var(--border))]"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                style={{ originY: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-ink font-semibold">{edu.degree}</h3>
                <span className="font-mono text-xs text-muted">{edu.date}</span>
              </div>
              {edu.school && <p className="text-amber text-sm mt-0.5">{edu.school}</p>}
              <p className="text-muted text-sm mt-0.5">{edu.university}</p>
              <p className="font-mono text-xs text-muted mt-1">{edu.year}</p>
            </div>
          ))}
        </div>
      </ScanReveal>
    </section>
  );
}
