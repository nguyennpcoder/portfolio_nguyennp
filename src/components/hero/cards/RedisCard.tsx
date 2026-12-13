import { CardShell } from "./CardShell";

const POINTS = "1,28 12,25 23,27 34,20 45,22 56,15 67,17 78,10 89,12 100,6 112,8 119,4";

export function RedisCard({ index }: { index: number }) {
  return (
    <CardShell index={index} label="Redis" meta="cache" footer="p99 1.8 ms · TTL 300s">
      <div className="flex items-end justify-between gap-4">
        <p className="font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] text-foreground">
          98.4<span className="text-[0.55em] text-muted-foreground">%</span>
        </p>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          cache hit
        </span>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 34"
        className="mt-3 h-9 w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="redis-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--color-primary-text)" />
            <stop offset="1" stopColor="var(--color-azure-400)" />
          </linearGradient>
        </defs>
        <polyline
          points={POINTS}
          fill="none"
          stroke="url(#redis-line)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <span
          className="block h-full w-full origin-left rounded-full bg-[var(--deck-success)]"
          style={{ transform: "scaleX(0.984)" }}
        />
      </div>
    </CardShell>
  );
}
