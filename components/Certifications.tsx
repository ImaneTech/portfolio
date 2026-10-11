"use client";

import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

// Per-badge component so each has its own image-error state
function CertBadge({ image, name, org }: { image: string | null; name: string; org: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <span className="cert-badge group-hover:scale-105 transition-transform duration-300" aria-hidden="true">
      {image && !imgError ? (
        <span className="cert-badge__img-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={name}
            className="cert-badge__img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </span>
      ) : (
        org
      )}
    </span>
  );
}

export default function Certifications() {
  const { lang } = useApp();
  const t = dict[lang].certifications;
  const reduceMotion = useReducedMotion();
  type CertItem = (typeof t.items)[number];
  const items: CertItem[] = reduceMotion ? [...t.items] : [...t.items, ...t.items];

  return (
    <section className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="amber">
        <SectionLabel>{t.label}</SectionLabel>
        <div className={`cert-marquee ${reduceMotion ? "cert-marquee--static" : ""}`} aria-label="Certifications">
          <div className="cert-track">
            {items.map((c, i) => {
              const isDuplicate = i >= t.items.length;
              // pdf field exists on the item (added to content.ts)
              const pdfPath = (c as CertItem & { pdf?: string }).pdf ?? null;

              const chipContent = (
                <>
                  <CertBadge image={c.image} name={c.name} org={c.org} />
                  <span className="cert-chip-text">
                    <span className="cert-chip-name">{c.name}</span>
                    <span className="cert-chip-date">{c.date}</span>
                  </span>
                </>
              );

              const sharedProps = {
                className: "cert-chip group",
                ...(isDuplicate ? { "aria-hidden": true as const, tabIndex: -1 } : {}),
                onTouchStart: (e: React.TouchEvent<HTMLElement>) => {
                  const track = e.currentTarget.closest('.cert-track');
                  if (track instanceof HTMLElement) track.style.animationPlayState = 'paused';
                },
                onTouchEnd: (e: React.TouchEvent<HTMLElement>) => {
                  const track = e.currentTarget.closest('.cert-track');
                  if (track instanceof HTMLElement && !reduceMotion) track.style.animationPlayState = 'running';
                },
              };

              return pdfPath ? (
                <a
                  key={`${c.name}-${i}`}
                  {...sharedProps}
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {chipContent}
                </a>
              ) : (
                <div key={`${c.name}-${i}`} {...sharedProps}>
                  {chipContent}
                </div>
              );
            })}
          </div>
        </div>
      </ScanReveal>
    </section>
  );
}
