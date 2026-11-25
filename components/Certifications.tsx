"use client";

import { useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import { X, ExternalLink, ZoomIn, Award } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

// Per-badge component so each has its own image-error state
function CertBadge({ image, name, org }: { image: string | null; name: string; org: string }) {
  const [imgError, setImgError] = useState(false);

  return (
    <span className="cert-badge relative group" aria-hidden="true">
      {image && !imgError ? (
        <span className="cert-badge__img-wrap relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={name}
            className="cert-badge__img"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          <span className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 text-cyan text-[10px] p-0.5 rounded pointer-events-none flex items-center gap-0.5 font-mono">
            <ZoomIn size={12} />
          </span>
        </span>
      ) : (
        org
      )}
    </span>
  );
}

interface CertItem {
  name: string;
  date: string;
  org: string;
  image?: string | null;
  pdf?: string | null;
}

export default function Certifications() {
  const { lang } = useApp();
  const t = dict[lang].certifications;
  const badgesData = dict[lang].badges;
  const reduceMotion = useReducedMotion();
  const rawItems = t.items as unknown as CertItem[];
  const items: CertItem[] = reduceMotion ? [...rawItems] : [...rawItems, ...rawItems];

  const rawBadges = badgesData.items as unknown as Array<{ name: string; org: string; date: string; image: string; url: string }>;
  const badgeItems = reduceMotion ? [...rawBadges] : [...rawBadges, ...rawBadges];

  // Selected certificate for high-res modal preview
  const [selectedCert, setSelectedCert] = useState<CertItem | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    if (selectedCert) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedCert]);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-border overflow-visible">
      <ScanReveal color="amber">
        <div className="max-w-4xl mx-auto mb-2 flex items-center justify-between">
          <SectionLabel>{t.label}</SectionLabel>
          <span className="text-xs font-mono text-muted hidden sm:inline-block">
            {lang === "fr" ? "Cliquez sur un certificat pour l'agrandir" : "Click any certificate to expand"}
          </span>
        </div>
        <div className={`cert-marquee ${reduceMotion ? "cert-marquee--static" : ""}`} aria-label="Certifications">
          <div className="cert-track">
            {items.map((c, i) => {
              const isDuplicate = i >= t.items.length;
              const pdfPath = c.pdf ?? null;

              const chipContent = (
                <>
                  <CertBadge image={c.image ?? null} name={c.name} org={c.org} />
                  <span className="cert-chip-text">
                    <span className="cert-chip-name">{c.name}</span>
                    <span className="cert-chip-date">{c.date}</span>
                  </span>
                </>
              );

              return (
                <button
                  type="button"
                  key={`${c.name}-${i}`}
                  className="cert-chip group text-left border-0 bg-transparent p-0"
                  {...(isDuplicate ? { "aria-hidden": true as const, tabIndex: -1 } : {})}
                  onClick={() => setSelectedCert(c)}
                  onTouchStart={(e) => {
                    const track = e.currentTarget.closest('.cert-track');
                    if (track instanceof HTMLElement) track.style.animationPlayState = 'paused';
                  }}
                  onTouchEnd={(e) => {
                    const track = e.currentTarget.closest('.cert-track');
                    if (track instanceof HTMLElement && !reduceMotion) track.style.animationPlayState = 'running';
                  }}
                >
                  {chipContent}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Badges Section with same marquee animation */}
        <div className="max-w-4xl mx-auto mt-12 mb-3 flex items-center justify-between">
          <SectionLabel>{badgesData.label}</SectionLabel>
          <a
            href={badgesData.credlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-cyan hover:underline"
          >
            <Award size={14} />
            <span>{badgesData.viewCredly}</span>
            <ExternalLink size={12} />
          </a>
        </div>
        <div className={`cert-marquee ${reduceMotion ? "cert-marquee--static" : ""}`} aria-label="Badges">
          <div className="badge-track">
            {badgeItems.map((b, i) => {
              const isDuplicate = i >= badgesData.items.length;
              return (
                <a
                  key={`${b.name}-${i}`}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="badge-chip group"
                  {...(isDuplicate ? { "aria-hidden": true as const, tabIndex: -1 } : {})}
                >
                  <span className="badge-icon-box">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image} alt={b.name} className="badge-icon-img" loading="lazy" />
                  </span>
                  <span className="cert-chip-text">
                    <span className="cert-chip-name">{b.name}</span>
                    <span className="cert-chip-date">{b.org} · {b.date}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </ScanReveal>

      {/* High-Resolution Modal Zoom Viewer */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col bg-panel border border-cyan/40 rounded-lg shadow-2xl p-4 sm:p-6 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
              <div>
                <h3 className="font-mono text-base sm:text-lg font-bold text-ink">
                  {selectedCert.name}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-cyan mt-0.5">
                  {selectedCert.org} — {selectedCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {selectedCert.pdf && (
                  <a
                    href={selectedCert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-cyan/40 hover:border-cyan text-cyan rounded bg-cyan/10 hover:bg-cyan/20 transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 text-muted hover:text-ink hover:bg-white/10 rounded transition-colors"
                  aria-label="Close preview"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Modal Image Body with Large Clear Display */}
            <div className="flex-1 overflow-auto flex items-center justify-center p-2 sm:p-4 bg-black/40 rounded-md my-4">
              {selectedCert.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded shadow-lg"
                />
              ) : (
                <div className="text-center py-16 font-mono text-muted">
                  <p>{selectedCert.name}</p>
                  <p className="text-xs mt-2">{selectedCert.org}</p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between text-xs font-mono text-muted pt-2 border-t border-border">
              <span>{lang === "fr" ? "Aperçu certifié" : "Verified credential"}</span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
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
