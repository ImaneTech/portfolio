"use client";

import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";

export default function Footer() {
  const { lang } = useApp();
  const t = dict[lang].footer;
  return (
    <footer className="max-w-4xl mx-auto px-6 py-10 border-t border-border">
      <p className="font-mono text-xs text-muted">
        <span className="text-amber">·</span> {t}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
