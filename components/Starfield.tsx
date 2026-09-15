"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; phase: number; speed: number };

type Layer = {
  stars: Star[];
  ratio: number;
  sizeRange: [number, number];
  alphaMax: number;
  shift: number; // max px offset applied on full mouse travel — depth cue
};

type ShootingStar = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  born: number;
  duration: number;
};

const LAYER_DEFS: Omit<Layer, "stars">[] = [
  { ratio: 0.52, sizeRange: [0.3, 0.8], alphaMax: 0.55, shift: 5 }, // far
  { ratio: 0.32, sizeRange: [0.65, 1.25], alphaMax: 0.78, shift: 14 }, // mid
  { ratio: 0.16, sizeRange: [1.1, 1.9], alphaMax: 0.98, shift: 26 }, // near
];

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let layers: Layer[] = [];
    let frame: number;

    // pointer parallax targets, smoothed toward each frame
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    let shootingStar: ShootingStar | null = null;
    let nextShootAt = performance.now() + 15000 + Math.random() * 10000;

    // Stars render in the theme's ink color so they stay visible against
    // both a dark sky and a light one — hardcoding white made them
    // effectively invisible in light mode.
    function readStarRGB(): string {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--ink")
        .trim();
      return raw ? raw.replace(/\s+/g, ",") : "234,240,251";
    }
    let starRGB = readStarRGB();
    const themeObserver = new MutationObserver(() => {
      starRGB = readStarRGB();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * devicePixelRatio;
      canvas!.height = height * devicePixelRatio;
      canvas!.style.width = width + "px";
      canvas!.style.height = height + "px";
      ctx!.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

      const budget = Math.min(340, Math.floor((width * height) / 3800));
      layers = LAYER_DEFS.map((def) => ({
        ...def,
        stars: Array.from({ length: Math.max(8, Math.floor(budget * def.ratio)) }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r:
            def.sizeRange[0] +
            Math.random() * (def.sizeRange[1] - def.sizeRange[0]),
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.6,
        })),
      }));
    }

    function onPointerMove(e: PointerEvent) {
      pointerX = (e.clientX / width - 0.5) * 2;
      pointerY = (e.clientY / height - 0.5) * 2;
    }

    function spawnShootingStar() {
      const goingRight = Math.random() > 0.5;
      const startX = goingRight ? -20 : width + 20;
      const startY = Math.random() * height * 0.5;
      const angle = (goingRight ? 1 : -1) * (0.35 + Math.random() * 0.25); // shallow downward angle
      const speed = 260 + Math.random() * 140; // px/s — slow, deliberate streak
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed * (goingRight ? 1 : -1),
        vy: Math.sin(angle) * speed,
        len: 90 + Math.random() * 60,
        born: performance.now(),
        duration: 1100 + Math.random() * 500,
      };
    }

    function drawShootingStar(t: number) {
      if (!shootingStar) {
        if (t > nextShootAt) spawnShootingStar();
        return;
      }
      const elapsed = t - shootingStar.born;
      const p = elapsed / shootingStar.duration;
      if (p >= 1) {
        shootingStar = null;
        nextShootAt = t + 15000 + Math.random() * 10000;
        return;
      }
      const sec = elapsed / 1000;
      const headX = shootingStar.x + shootingStar.vx * sec;
      const headY = shootingStar.y + shootingStar.vy * sec;
      const mag = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
      const dx = (shootingStar.vx / mag) * shootingStar.len;
      const dy = (shootingStar.vy / mag) * shootingStar.len;
      const tailX = headX - dx;
      const tailY = headY - dy;

      // fade in over first 15%, fade out over last 35%
      const fade =
        p < 0.15 ? p / 0.15 : p > 0.65 ? Math.max(0, 1 - (p - 0.65) / 0.35) : 1;

      const grad = ctx!.createLinearGradient(tailX, tailY, headX, headY);
      grad.addColorStop(0, `rgba(${starRGB},0)`);
      grad.addColorStop(1, `rgba(${starRGB},${0.8 * fade})`);
      ctx!.strokeStyle = grad;
      ctx!.lineWidth = 1.4;
      ctx!.lineCap = "round";
      ctx!.beginPath();
      ctx!.moveTo(tailX, tailY);
      ctx!.lineTo(headX, headY);
      ctx!.stroke();
    }

    function draw(t: number) {
      ctx!.clearRect(0, 0, width, height);

      if (!reduceMotion) {
        smoothX += (pointerX - smoothX) * 0.04;
        smoothY += (pointerY - smoothY) * 0.04;
      }

      for (const layer of layers) {
        const offX = reduceMotion ? 0 : smoothX * layer.shift;
        const offY = reduceMotion ? 0 : smoothY * layer.shift;
        for (const s of layer.stars) {
          const twinkle = reduceMotion
            ? 0.7
            : 0.45 + 0.55 * Math.abs(Math.sin(t * 0.0006 * s.speed + s.phase));
          ctx!.beginPath();
          ctx!.arc(s.x + offX, s.y + offY, s.r, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(${starRGB},${twinkle * layer.alphaMax})`;
          ctx!.fill();
        }
      }

      if (!reduceMotion) drawShootingStar(t);

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    }

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    if (!reduceMotion) window.addEventListener("pointermove", onPointerMove);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      themeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
