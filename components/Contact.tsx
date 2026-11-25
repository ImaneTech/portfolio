"use client";

import { Download, Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function Contact() {
  const { lang } = useApp();
  const t = dict[lang].contact;

  const contactLinks = [
    {
      label: "Email",
      value: t.email,
      href: `mailto:${t.email}`,
      icon: Mail,
      highlight: true,
      download: false,
    },
    {
      label: "GitHub",
      value: t.github.replace("https://", ""),
      href: t.github,
      icon: Github,
      highlight: false,
      download: false,
    },
    {
      label: "LinkedIn",
      value: t.linkedin.replace("https://", ""),
      href: t.linkedin,
      icon: Linkedin,
      highlight: false,
      download: false,
    },
    {
      label: "Curriculum Vitae",
      value: t.downloadCv,
      href: "/CV_ZOUINE_Imane.pdf",
      icon: Download,
      highlight: false,
      download: true,
    },
  ];

  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-16 border-t border-border">
      <ScanReveal color="cyan">
        <SectionLabel>{t.label}</SectionLabel>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                {...(item.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex items-center justify-between p-4 rounded-md border border-border bg-panel/60 hover:bg-panel hover:border-amber/60 transition-all duration-200"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="p-2 rounded bg-amber/10 text-amber group-hover:scale-105 transition-transform shrink-0">
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-muted uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="font-mono text-sm text-ink truncate group-hover:text-amber transition-colors mt-0.5">
                      {item.value}
                    </p>
                  </div>
                </div>
                {item.download ? (
                  <Download size={14} className="text-muted group-hover:text-amber transition-colors shrink-0 ml-2" />
                ) : (
                  <ExternalLink size={14} className="text-muted group-hover:text-amber transition-colors shrink-0 ml-2" />
                )}
              </a>
            );
          })}
        </div>
      </ScanReveal>
    </section>
  );
}
