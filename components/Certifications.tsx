"use client";

import { useReducedMotion } from "framer-motion";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function Certifications() {
  const { lang } = useApp();
  const t = dict[lang].certifications;
  const reduceMotion = useReducedMotion();
  const items = reduceMotion ? t.items : [...t.items, ...t.items];

  return (
    <section className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="amber">
        <SectionLabel>{t.label}</SectionLabel>
        <div className={`cert-marquee ${reduceMotion ? "cert-marquee--static" : ""}`}>
          <div className="cert-track">
            {items.map((c, i) => (
              <div key={`${c.name}-${i}`} className="cert-chip">
                <span className="cert-badge" aria-hidden="true">
                  {c.org}
                </span>
                <span className="cert-chip-text">
                  <span className="cert-chip-name">{c.name}</span>
                  <span className="cert-chip-date">{c.date}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScanReveal>
    </section>
  );
}
