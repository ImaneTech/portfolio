"use client";

import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";
import HudCorners from "./HudCorners";
import { getTechIcon } from "@/lib/tech-icons";

export default function Projects() {
  const { lang } = useApp();
  const t = dict[lang].projects;
  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="amber">
        <SectionLabel>{t.label}</SectionLabel>
        <div className="grid sm:grid-cols-2 gap-4">
          {t.items.map((p) => (
            <article key={p.title} className="relative glass-panel p-5 flex flex-col">
              <HudCorners color="cyan" size={14} inset={-6} />
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-ink font-semibold leading-snug">{p.title}</h3>
                <span className="font-mono text-[11px] text-muted shrink-0 mt-0.5">{p.date}</span>
              </div>
              <p className="font-mono text-xs text-amber mt-1">{p.tag}</p>
              <p className="text-muted text-sm leading-relaxed mt-3 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.stack.map((s) => {
                  const Icon = getTechIcon(s);
                  return (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink/80 border border-border px-2 py-0.5"
                    >
                      {Icon && <Icon className="w-3 h-3 text-muted shrink-0" aria-hidden="true" />}
                      {s}
                    </span>
                  );
                })}
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-glow font-mono text-xs text-amber mt-4 hover:underline w-fit"
                >
                  {t.viewRepo}
                </a>
              )}
            </article>
          ))}
        </div>
      </ScanReveal>
    </section>
  );
}
