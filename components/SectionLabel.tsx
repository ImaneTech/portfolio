export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs text-muted mb-6 flex items-center gap-2.5">
      <span className="relative inline-block w-2.5 h-2.5 shrink-0">
        <span className="absolute inset-0 rounded-full border border-amber/60" />
        <span className="absolute inset-[3px] rounded-full bg-amber glow-amber" />
      </span>
      <span className="text-glow-amber">{children}</span>
    </p>
  );
}
