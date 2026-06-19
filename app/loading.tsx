export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="font-mono text-sm text-ink-muted">
        <span className="text-accent-cyan">$</span> loading
        <span className="animate-blink">_</span>
      </div>
    </div>
  );
}
