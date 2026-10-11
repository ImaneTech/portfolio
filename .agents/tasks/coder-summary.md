# Coder Summary — Design Improvements (8 items)

Build status: ✅ `npm run build` passes, zero TypeScript errors.

---

## Files changed

### `components/Hero.tsx`
- Added `useRef`, `useState`, `useEffect` imports.
- Added `sectionRef` on the `<section id="top">` element.
- Added RAF-based mouse-parallax: attaches a `mousemove` listener (skipped on touch devices), smooths toward the mouse position relative to the section centre (factor 0.08 per frame), clamps to ±12px, and applies the result as `style={{ transform: \`translate(${offset.x}px, ${offset.y}px)\` }}` on the orbit-rings `<svg>`. Inner `<g>` orbit animations are unaffected.

### `components/Nav.tsx`
- In the desktop `<ul>`, added `relative` to each `<li>`.
- Added `relative` to each `<a>` className.
- Appended a `<span aria-hidden="true">` inside each `<a>` that renders a 2px amber underline; opacity is 1 when the link is active, 0 otherwise, with a 200ms ease transition.

### `components/SectionLabel.tsx`
- Added `"use client"` directive.
- Added `import { motion } from "framer-motion"`.
- Converted the outer `<p>` to `<motion.p>`.
- Converted the bullet `<span>` to `<motion.span>` with `initial={{ scale: 0, opacity: 0 }}`, `whileInView={{ scale: 1, opacity: 1 }}`, `viewport={{ once: true }}`, `transition={{ duration: 0.2, ease: "easeOut" }}`.
- Label text span left as a plain `<span>`.

### `components/Experience.tsx`
- Added `import { motion } from "framer-motion"`.
- Changed each job `<div className="border-l border-border pl-6">` to `<div className="relative pl-6">` (removed `border-l border-border`).
- Added a `<motion.span aria-hidden="true">` as the first child, animated with `scaleY: 0 → 1` (`originY: 0`) via `whileInView`, `once: true, amount: 0.3`, `duration: 0.4`.

### `components/Education.tsx`
- Same changes as `Experience.tsx` applied to the education items.

### `components/Skills.tsx`
- Added `import React from "react"` and `import { motion } from "framer-motion"`.
- Replaced `<p>{g.items.join("  ·  ")}</p>` with a `<motion.p>` that staggers children at 40ms intervals (`staggerChildren: 0.04`).
- Each skill item is a `<motion.span>` with `hidden: { opacity: 0, x: -4 }` → `visible: { opacity: 1, x: 0 }`, wrapped in a `<React.Fragment key={item}>`.
- Separator `·` spans are plain (non-animated).

### `app/globals.css`
**Improvement 3 — scan sweep:**
- Added `position: relative` and `overflow: hidden` to the existing `.glass-panel` rule.
- Added `@keyframes scan-sweep` (0 → 300px translateY, fades out at 100%).
- Added `.glass-panel::before` pseudo-element (1px amber line, hidden at top, z-index 2).
- Added `.glass-panel:hover::before` triggering the sweep animation.
- Added `[data-theme="light"] .glass-panel::before` with reduced opacity (0.4).

**Improvement 7 — paper texture:**
- Replaced the `[data-theme="light"] body` background-image declaration with a three-layer version: SVG fractalNoise grain tile (200×200, `scroll` attachment, ~3.5% alpha) + two fixed grid gradients (48×48).

**Improvement 8 — scrollbar:**
- Added `[data-theme="light"] *` scrollbar-color override (muted/0.4, transparent track).
- Added `[data-theme="light"] ::-webkit-scrollbar` (6px, transparent background).
- Added `[data-theme="light"] ::-webkit-scrollbar-thumb` (muted/0.4, 3px border-radius).
