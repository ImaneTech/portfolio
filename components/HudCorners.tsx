import type { CSSProperties } from "react";

type HudCornersProps = {
  color?: "amber" | "cyan";
  size?: number;
  inset?: number;
};

/** Targeting-reticle corner brackets, absolutely positioned over a `relative` parent. */
export default function HudCorners({ color = "cyan", size = 16, inset = -8 }: HudCornersProps) {
  const varName = color === "amber" ? "--amber" : "--cyan";
  const borderColor = `rgb(var(${varName}) / 0.85)`;
  const glow =
    color === "amber"
      ? "0 0 8px rgb(var(--amber) / 0.4)"
      : "0 0 8px rgb(var(--cyan) / 0.35)";
  const base: CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    borderColor,
    borderStyle: "solid",
    filter: `drop-shadow(${glow})`,
  };

  return (
    <span aria-hidden="true" className="hud-corners">
      <span style={{ ...base, top: inset, left: inset, borderWidth: "2px 0 0 2px" }} />
      <span style={{ ...base, top: inset, right: inset, borderWidth: "2px 2px 0 0" }} />
      <span style={{ ...base, bottom: inset, left: inset, borderWidth: "0 0 2px 2px" }} />
      <span style={{ ...base, bottom: inset, right: inset, borderWidth: "0 2px 2px 0" }} />
    </span>
  );
}
