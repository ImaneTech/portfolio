"use client";

import { Download, Linkedin } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function Contact() {
  const { lang } = useApp();
  const t = dict[lang].contact;
  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="cyan">
        <SectionLabel>{t.label}</SectionLabel>
        <p className="max-w-prose text-ink/90 leading-relaxed mb-6">{t.p1}</p>
        <div className="flex flex-wrap items-center gap-5 font-mono text-sm">
          <a href={`mailto:${t.email}`} className="link-glow text-amber hover:underline w-fit">
            {t.email}
          </a>
          <a
            href={t.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow text-muted hover:text-amber w-fit"
          >
            {t.github.replace("https://", "")}
          </a>
          <a
            href={t.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow flex items-center gap-1.5 text-muted hover:text-amber w-fit"
          >
            <Linkedin size={14} />
            {t.linkedin.replace("https://", "")}
          </a>
          <a
            href="/CV_ZOUINE_Imane.pdf"
            download
            className="btn-glow flex items-center gap-1.5 border border-border px-3 py-1.5 text-ink hover:border-amber hover:text-amber transition-colors w-fit"
          >
            <Download size={14} />
            {t.downloadCv}
          </a>
        </div>
      </ScanReveal>
    </section>
  );
}
