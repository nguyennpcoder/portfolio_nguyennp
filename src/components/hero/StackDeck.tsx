"use client";

import { useRef } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { usePageVisible } from "@/lib/hooks";
import { HERO_CONFIG } from "./hero.config";
import { useInView } from "./useInView";
import { ApiCard } from "./cards/ApiCard";
import { KafkaCard } from "./cards/KafkaCard";
import { PaymentsCard } from "./cards/PaymentsCard";
import { RedisCard } from "./cards/RedisCard";
import { PortraitCard } from "./cards/PortraitCard";

/**
 * CSS 3D stack. Desktop hover tilts the whole pile with quickTo; the per-card
 * translateZ offsets create the parallax. On mobile it becomes a native
 * scroll-snap carousel with no transforms and no pointer listeners.
 */
export function StackDeck() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: "160px 0px" });
  const pageVisible = usePageVisible();
  const active = inView && pageVisible;
  const { t } = useLocale();
  const settle = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const deck = ref.current;
      if (!deck) return;
      if (prefersReducedMotion()) return;

      const query = window.matchMedia(
        "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
      );
      if (!query.matches) return;

      const tilt = deck.querySelector<HTMLElement>("[data-deck-tilt]");
      if (!tilt) return;

      const max = HERO_CONFIG.deck.tiltMax;
      const rotX = gsap.quickTo(tilt, "rotationX", {
        duration: HERO_CONFIG.deck.tiltDuration,
        ease: HERO_CONFIG.deck.tiltEase,
      });
      const rotY = gsap.quickTo(tilt, "rotationY", {
        duration: HERO_CONFIG.deck.tiltDuration,
        ease: HERO_CONFIG.deck.tiltEase,
      });

      let hovered = false;

      const onEnter = () => {
        hovered = true;
        tilt.style.willChange = "transform";
      };

      const onMove = (event: PointerEvent) => {
        const rect = tilt.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width - 0.5));
        const py = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height - 0.5));
        rotY(px * max * 2);
        rotX(-py * max * 2);
      };

      const onLeave = () => {
        hovered = false;
        rotX(0);
        rotY(0);
        settle.current?.kill();
        settle.current = gsap.delayedCall(HERO_CONFIG.deck.tiltDuration + 0.1, () => {
          if (!hovered) tilt.style.willChange = "";
        });
      };

      deck.addEventListener("pointerenter", onEnter);
      deck.addEventListener("pointermove", onMove, { passive: true });
      deck.addEventListener("pointerleave", onLeave);

      return () => {
        deck.removeEventListener("pointerenter", onEnter);
        deck.removeEventListener("pointermove", onMove);
        deck.removeEventListener("pointerleave", onLeave);
        settle.current?.kill();
        settle.current = null;
        tilt.style.willChange = "";
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-deck data-active={active ? "true" : "false"} className="deck">
      <div className="deck-perspective">
        <div data-deck-scroll className="deck-scroll">
          <div data-deck-tilt className="deck-tilt">
            <div
              className="deck-stack"
              role="group"
              aria-label={t("deck.stackLabel")}
              tabIndex={0}
            >
              <ApiCard index={0} active={active} />
              <KafkaCard index={1} />
              <PaymentsCard index={2} />
              <RedisCard index={3} />
              <PortraitCard index={4} />
            </div>
          </div>
        </div>
      </div>

      <p className="deck-hint" aria-hidden="true">
        <span className="deck-hint-dot" />
        <span className="hidden lg:inline">{t("deck.tiltHint")}</span>
        <span className="lg:hidden">{t("deck.swipeHint")}</span>
      </p>
    </div>
  );
}
