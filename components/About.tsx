"use client";

import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function About() {
  const { lang } = useApp();
  const t = dict[lang].about;
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="amber">
        <SectionLabel>{t.label}</SectionLabel>
        <div className="max-w-prose text-ink/90 leading-relaxed space-y-4">
          <p>{t.p1}</p>
          <p>{t.p2}</p>
        </div>
      </ScanReveal>
    </section>
  );
}
