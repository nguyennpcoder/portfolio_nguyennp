"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { CardShell } from "./CardShell";

const LINES = [
  { text: "POST /api/bookings", tone: "text-foreground/90" },
  { text: "content-type: application/json", tone: "text-muted-foreground" },
  { text: "→ 201 Created · 42ms", tone: "text-[var(--deck-success)]" },
];

const TOTAL = LINES.reduce((sum, line) => sum + line.text.length, 0);

/**
 * Types a request line by line. The timeline is paused by the deck whenever it
 * leaves the viewport, so nothing runs while scrolled away.
 */
export function ApiCard({ index, active }: { index: number; active: boolean }) {
  const scope = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = scope.current;
      if (!root) return;

      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>("[data-api-line]"),
      );
      if (nodes.length === 0) return;

      const state = { n: 0 };
      const paint = () => {
        let remaining = Math.floor(state.n);
        for (let i = 0; i < nodes.length; i += 1) {
          const length = LINES[i]?.text.length ?? 0;
          const visible = Math.max(0, Math.min(length, remaining));
          nodes[i].textContent = LINES[i]?.text.slice(0, visible) ?? "";
          remaining -= length;
        }
      };

      paint();

      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.15 });
      tl.to(
        state,
        {
          n: TOTAL,
          duration: Math.max(1.15, TOTAL * 0.022),
          ease: "none",
          onUpdate: paint,
        },
        0.25,
      )
        .to({}, { duration: 2.9 })
        .to(state, { n: 0, duration: 0.22, ease: "none", onUpdate: paint });

      timeline.current = tl;

      return () => {
        tl.kill();
        timeline.current = null;
      };
    },
    { scope },
  );

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;
    if (active) tl.play();
    else tl.pause();
  }, [active]);

  return (
    <CardShell
      rootRef={scope}
      index={index}
      label="API"
      meta="Spring Boot"
      footer="JWT · RBAC · idempotent"
    >
      <div className="api-lines" aria-hidden="true">
        {LINES.map((line, lineIndex) => (
          <div className="api-line" key={line.text}>
            <span data-api-line className={line.tone} />
            {lineIndex === LINES.length - 1 ? (
              <span className="api-caret motion-reduce:hidden" />
            ) : null}
          </div>
        ))}
      </div>
      <p className="sr-only">
        Example API request: POST /api/bookings returns 201 Created in 42
        milliseconds.
      </p>
    </CardShell>
  );
}
