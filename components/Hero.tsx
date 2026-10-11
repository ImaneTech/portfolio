"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import HudCorners from "./HudCorners";

const DIAL_TICKS = [45, 90, 135, 180, 225, 270, 315];

export default function Hero() {
  const { lang } = useApp();
  const t = dict[lang].hero;

  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if ("ontouchstart" in window) return;

    const section = sectionRef.current;
    if (!section) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId: number;
    let running = true;

    function loop() {
      if (!running) return;
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      setOffset({ x: current.x, y: current.y });
      rafId = requestAnimationFrame(loop);
    }

    function onMouseMove(e: MouseEvent) {
      const rect = section!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      target.x = Math.max(-12, Math.min(12, ((e.clientX - cx) / (rect.width / 2)) * 12));
      target.y = Math.max(-12, Math.min(12, ((e.clientY - cy) / (rect.height / 2)) * 12));
    }

    section.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      section.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden">
      {/* orbit rings — an instrument dial, not just decoration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-32 -top-28 w-[520px] h-[520px] opacity-[0.55] hidden sm:block"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      >
        <g
          className="motion-safe:animate-orbit-slow"
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle
            cx="200"
            cy="200"
            r="160"
            fill="none"
            stroke="rgb(var(--border))"
            strokeWidth="1"
          />
          {DIAL_TICKS.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 200 + 160 * Math.sin(rad);
            const y = 200 - 160 * Math.cos(rad);
            return <circle key={deg} cx={x} cy={y} r="1.5" fill="rgb(var(--border))" />;
          })}
          <circle
            cx="200"
            cy="40"
            r="3.5"
            fill="rgb(var(--amber))"
            className="glow-amber-svg motion-safe:animate-pulse-glow"
          />
        </g>
        <g
          className="motion-safe:animate-orbit-slow-rev"
          style={{ transformOrigin: "200px 200px" }}
        >
          <circle
            cx="200"
            cy="200"
            r="120"
            fill="none"
            stroke="rgb(var(--border))"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="86"
            fill="none"
            stroke="rgb(var(--border) / 0.6)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          <circle cx="320" cy="200" r="2" fill="rgb(var(--cyan))" className="glow-cyan-svg" />
        </g>
      </svg>

      <div className="hero-grid-floor" />

      <div className="relative max-w-4xl mx-auto px-6 pt-40 pb-24">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
          }}
          className="font-mono text-sm sm:text-base space-y-1.5 text-muted"
        >
          {t.boot.map((line, i) => (
            <motion.p
              key={i}
              variants={{
                hidden: { opacity: 0, y: 6 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={
                line.startsWith(">") ? "text-amber" : "text-ink/90"
              }
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 1.1, ease: "easeOut" }}
          className="relative inline-block mt-8"
        >
          <HudCorners color="amber" size={16} inset={-14} />
          <h1 className="font-mono text-3xl sm:text-5xl font-bold text-ink text-glow-amber">
            {t.name}
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.3 }}
          className="mt-4 max-w-prose text-muted leading-relaxed"
        >
          {t.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.45 }}
          className="mt-8 flex gap-4 font-mono text-sm"
        >
          <a
            href="#projects"
            className="btn-glow border border-amber text-amber px-4 py-2 hover:bg-amber hover:text-bg transition-colors"
          >
            {t.viewProjects}
          </a>
          <a
            href="#contact"
            className="btn-glow border border-border text-ink px-4 py-2 hover:border-amber transition-colors"
          >
            {t.getInTouch}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
