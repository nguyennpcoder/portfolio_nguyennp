"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";

/**
 * White cursor dot that trails the pointer and grows over interactive
 * elements. `mix-blend-mode: difference` keeps it visible on both the black
 * canvas and bright screenshots. Desktop fine pointers only; off for touch
 * and reduced motion.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery("(pointer: fine)");
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const el = ref.current;
    if (!el) return;

    let x = -100;
    let y = -100;
    let targetX = x;
    let targetY = y;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let visible = false;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      const target = event.target as Element | null;
      const interactive = target?.closest?.(
        "a, button, input, textarea, select, [role='button'], [data-cursor='interactive']",
      );
      targetScale = interactive ? 1.8 : 1;

      if (!visible) {
        visible = true;
        x = targetX;
        y = targetY;
        el.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
    };

    const tick = () => {
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      scale += (targetScale - scale) * 0.15;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };

    document.documentElement.classList.add("custom-cursor-active");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="custom-cursor"
      style={{ opacity: 0 }}
    />
  );
}
