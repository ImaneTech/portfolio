/** Persistent cockpit-style viewport frame — corner brackets + side edge lines, fixed to the browser window. */
export default function HudFrame() {
  return (
    <div className="hud-frame-overlay" aria-hidden="true">
      <span className="hud-frame-corner hud-frame-corner--tl" />
      <span className="hud-frame-corner hud-frame-corner--tr" />
      <span className="hud-frame-corner hud-frame-corner--bl" />
      <span className="hud-frame-corner hud-frame-corner--br" />
      <span className="hud-frame-edge hud-frame-edge--left" />
      <span className="hud-frame-edge hud-frame-edge--right" />
    </div>
  );
}
