"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

interface Attestation {
  src: string;
  title: string;
  subtitle: string;
}

export default function Experience() {
  const { lang } = useApp();
  const t = dict[lang].experience;
  const [selected, setSelected] = useState<Attestation | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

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
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-ink font-semibold">{job.role}</h3>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted">{job.date}</span>
                    {attestation && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelected({ src: attestation, title: job.role, subtitle: `${job.org} — ${job.date}` })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 font-mono text-xs text-amber bg-amber/10 hover:bg-amber/20 border border-amber/30 rounded transition-colors"
                      >
                        attestation
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-0.5">
                  <p className="text-amber text-sm">{job.org}</p>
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

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col bg-panel border border-cyan/40 rounded-lg shadow-2xl p-4 sm:p-6 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h3 className="font-mono text-base sm:text-lg font-bold text-ink">
                  {selected.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-cyan mt-0.5">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 text-muted hover:text-ink hover:bg-white/10 rounded transition-colors"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center p-2 sm:p-4 bg-black/40 rounded-md my-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded shadow-lg"
              />
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-muted pt-2 border-t border-border">
              <span>{lang === "fr" ? "Attestation de stage" : "Internship attestation"}</span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="hover:text-ink underline"
              >
                {lang === "fr" ? "Fermer [Échap]" : "Close [Esc]"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
