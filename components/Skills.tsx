"use client";

import React from "react";
import { motion } from "framer-motion";
import { useApp } from "@/lib/app-context";
import { dict } from "@/lib/content";
import SectionLabel from "./SectionLabel";
import ScanReveal from "./ScanReveal";

export default function Skills() {
  const { lang } = useApp();
  const t = dict[lang].skills;
  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-20 border-t border-border">
      <ScanReveal color="cyan">
        <SectionLabel>{t.label}</SectionLabel>
        <div className="space-y-5">
          {t.groups.map((g) => (
            <div key={g.label} className="grid sm:grid-cols-[180px_1fr] gap-x-6 gap-y-1">
              <p className="font-mono text-xs text-muted pt-0.5">{g.label}</p>
              <motion.p
                className="text-ink/90 text-sm leading-relaxed"
                variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
              >
                {g.items.map((item, idx) => (
                  <React.Fragment key={item}>
                    <motion.span
                      variants={{
                        hidden: { opacity: 0, x: -4 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                      {item}
                    </motion.span>
                    {idx < g.items.length - 1 && (
                      <span className="text-muted select-none">{"  ·  "}</span>
                    )}
                  </React.Fragment>
                ))}
              </motion.p>
            </div>
          ))}
        </div>
      </ScanReveal>
    </section>
  );
}
