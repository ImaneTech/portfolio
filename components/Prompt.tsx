export default function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-sm text-muted mb-4">
      <span className="text-amber">imane</span>
      <span className="text-muted">@</span>
      <span className="text-amber">portfolio</span>
      <span className="text-muted">:~$ </span>
      <span className="text-ink">{children}</span>
    </p>
  );
}
