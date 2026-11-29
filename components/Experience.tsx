"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function Experience() {
  const { lang } = useApp();
  const t = dict[lang].experience;
  return (
    <section id="experience" className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="cyan">
        <SectionLabel>{t.label}</SectionLabel>
        <div className="space-y-10">
          {t.jobs.map((job) => {
            const attestation = (job as typeof job & { attestation?: string }).attestation;
            return (
              <div key={job.org} className="relative pl-6">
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
                  <h3 className="text-ink font-semibold">{job.role}</h3>
                  <span className="font-mono text-xs text-muted">{job.date}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-0.5">
                  <p className="text-amber text-sm">{job.org}</p>
                  {attestation && (
                    <a
                      href={attestation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-amber transition-colors"
                    >
                      <ExternalLink size={11} />
                      attestation
                    </a>
                  )}
                </div>
                <ul className="mt-3 space-y-1.5 text-muted text-sm leading-relaxed">
                  {job.points.map((p, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-amber font-mono shrink-0">--</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </ScanReveal>
    </section>
  );
}
