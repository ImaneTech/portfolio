"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Download, Menu, X } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";

const SECTION_IDS = ["about", "experience", "education", "projects", "skills", "contact"];

export default function Nav() {
  const { theme, toggleTheme, lang, toggleLang } = useApp();
  const t = dict[lang];
  const [active, setActive] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#education", label: t.nav.education },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      <nav className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between font-mono text-sm">
        <a href="#top" className="text-ink shrink-0">
          imane<span className="text-amber">.zouine</span>
        </a>
        
        {/* Desktop nav */}
        <ul className="hidden md:flex gap-6 text-muted">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href} className="relative">
                <a
                  href={l.href}
                  data-active={isActive}
                  className={`relative link-glow transition-colors ${
                    isActive ? "text-amber" : "hover:text-amber"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 right-0 h-[2px] bg-amber transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={t.contact.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-glow hidden sm:flex items-center gap-1.5 text-muted hover:text-amber transition-colors"
            aria-label={t.nav.cv}
          >
            <Download size={14} />
            <span>{t.nav.cv}</span>
          </a>
          <button
            onClick={toggleLang}
            className="btn-glow border border-border px-2 py-1 text-xs text-muted hover:text-amber hover:border-amber transition-colors"
            aria-label="toggle language"
          >
            {lang === "en" ? "FR" : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            className="link-glow text-muted hover:text-amber transition-colors"
            aria-label="toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden link-glow text-muted hover:text-amber transition-colors"
            aria-label={mobileOpen ? "close menu" : "open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-bg/95 backdrop-blur">
          <ul className="flex flex-col px-6 py-4 gap-4 text-muted">
            {links.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={handleLinkClick}
                    data-active={isActive}
                    className={`link-glow transition-colors block ${
                      isActive ? "text-amber" : "hover:text-amber"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={t.contact.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="link-glow flex items-center gap-1.5 text-muted hover:text-amber transition-colors"
              >
                <Download size={14} />
                <span>{t.nav.cv}</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
