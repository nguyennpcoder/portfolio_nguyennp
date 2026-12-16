"use client";

import { useRef } from "react";
import {
  ArrowRight,
  EnvelopeSimple,
  FileText,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from "@phosphor-icons/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { StackDeck } from "@/components/hero/StackDeck";
import { HERO_CONFIG } from "@/components/hero/hero.config";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { t, content } = useLocale();
  const { profile, stats, cv } = content;

  useGSAP(
    () => {
      let removeSpotlight: (() => void) | undefined;

      if (prefersReducedMotion()) return;

      const heading = headingRef.current;

      // Masked word reveal for the headline, once fonts have settled.
      let split: SplitText | null = null;
      let cancelled = false;
      const runSplit = () => {
        if (cancelled || !heading) return;
        split = new SplitText(heading, { type: "lines,words", linesClass: "overflow-hidden" });
        // Mask reveal only — no opacity fade, so the first viewport is never
        // rendered at reduced contrast while animating in.
        gsap.from(split.words, {
          yPercent: 115,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.035,
          delay: 0.1,
        });
      };

      if (document.fonts?.status === "loaded") runSplit();
      else document.fonts?.ready.then(runSplit);

      // Entrance for the supporting copy and deck. Transform-only for the same
      // reason as above: text keeps its final, audited colour from frame one.
      gsap.from("[data-hero-fade]", {
        y: 18,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        delay: 0.35,
      });

      const finePointer = window.matchMedia("(pointer: fine)").matches;

      // Banner spotlight: a 520px violet radial glow that eases after the
      // pointer inside the hero section.
      const spot = spotlightRef.current;
      const section = rootRef.current;
      if (spot && section && finePointer) {
        const toX = gsap.quickTo(spot, "x", { duration: 0.4, ease: "power2.out" });
        const toY = gsap.quickTo(spot, "y", { duration: 0.4, ease: "power2.out" });

        const onMove = (event: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          toX(event.clientX - rect.left - 260);
          toY(event.clientY - rect.top - 260);
          gsap.to(spot, { opacity: 1, duration: 0.3, overwrite: "auto" });
        };
        const onLeave = () => {
          gsap.to(spot, { opacity: 0, duration: 0.5, overwrite: "auto" });
        };

        section.addEventListener("pointermove", onMove, { passive: true });
        section.addEventListener("pointerleave", onLeave);
        removeSpotlight = () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      }

      return () => {
        cancelled = true;
        split?.revert();
        removeSpotlight?.();
      };
    },
    { scope: rootRef },
  );

  // Pinned desktop choreography ported from the `portfolio_nguyen copy`
  // build: the four capability cards fan out around the profile card, then
  // flatten into a row while the name recedes. Mobile keeps the static pile
  // and turns it into a scroll-snap carousel (see globals.css).
  useGSAP(
    () => {
      const section = rootRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(
            section.querySelectorAll("[data-deck-card]"),
          );
          const deck = section.querySelector<HTMLElement>("[data-deck-scroll]");
          const name = section.querySelector<HTMLElement>("[data-hero-name]");
          const fades = gsap.utils.toArray<HTMLElement>(
            section.querySelectorAll("[data-hero-fade]"),
          );
          const statsRow = section.querySelector<HTMLElement>("[data-hero-stats]");
          if (!deck || !name || cards.length === 0) return;

          const initial = HERO_CONFIG.deck.initial;
          cards.forEach((card, index) => {
            const item = initial[Math.min(index, initial.length - 1)];
            gsap.set(card, {
              x: item.x,
              y: item.y,
              z: item.z,
              rotate: item.rotate,
            });
          });

          if (statsRow) gsap.set(statsRow, { opacity: 0 });

          /* Each segment owns its scroll range, so the fan can never reach the
             row state and xPercent never adds up on a scrub tick. */
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${HERO_CONFIG.deck.focus.scrollLengthPercent}%`,
              pin: true,
              pinSpacing: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onToggle: (self) => {
                section.dataset.pinned = self.isActive ? "true" : "false";
              },
            },
          });

          tl.fromTo(
            name,
            { scale: 1, opacity: 1, yPercent: 0 },
            {
              scale: 0.85,
              opacity: 0.16,
              yPercent: -7,
              duration: 0.5,
              ease: "power1.out",
            },
            0,
          )
            .fromTo(
              fades,
              { opacity: 1, y: 0 },
              {
                opacity: 0,
                y: -28,
                duration: 0.3,
                stagger: 0.012,
                ease: "power1.in",
              },
              0,
            )
            .to(
              deck,
              {
                rotationY: HERO_CONFIG.deck.rotateY,
                duration: 0.5,
                ease: "power1.inOut",
              },
              0,
            )
            .to(
              cards,
              {
                x: (index: number) => HERO_CONFIG.deck.fan[index]?.x ?? 0,
                y: (index: number) => HERO_CONFIG.deck.fan[index]?.y ?? 0,
                z: (index: number) => HERO_CONFIG.deck.fan[index]?.z ?? 0,
                rotate: (index: number) => HERO_CONFIG.deck.fan[index]?.rotate ?? 0,
                duration: 0.5,
                stagger: 0.02,
                ease: "power2.out",
              },
              0,
            );

          if (statsRow) {
            tl.to(statsRow, { opacity: 1, duration: 0.14, ease: "power1.out" }, 0.5);
          }

          tl.to(
            cards,
            {
              x: 0,
              xPercent: (index: number) =>
                (index - 2) * HERO_CONFIG.deck.rowStepPercent,
              y: 0,
              z: 0,
              rotate: 0,
              duration: 0.33,
              stagger: 0.012,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0.5,
          ).to(
            deck,
            {
              xPercent: HERO_CONFIG.deck.rowShiftPercent,
              scale: HERO_CONFIG.deck.rowScale,
              duration: 0.42,
              ease: "power2.inOut",
              immediateRender: false,
            },
            0.5,
          );

          /* Showcase: gather the row back into a single stack, then bring each
             card forward in turn while the others recede. Ends by restoring
             the row so the release into the next section is seamless. */
          const focus = HERO_CONFIG.deck.focus;

          tl.to(
            cards,
            {
              x: 0,
              xPercent: 0,
              y: 0,
              z: 0,
              rotate: 0,
              duration: focus.gatherDuration,
              ease: "power2.inOut",
              immediateRender: false,
            },
            focus.gatherAt,
          ).to(
            deck,
            {
              xPercent: 0,
              scale: 1,
              duration: focus.gatherDuration,
              ease: "power2.inOut",
              immediateRender: false,
            },
            focus.gatherAt,
          );

          cards.forEach((_, focusIndex) => {
            tl.to(
              cards,
              {
                scale: (index: number) =>
                  index === focusIndex ? focus.cardScale : focus.restScale,
                z: (index: number) =>
                  index === focusIndex ? focus.cardZ : focus.restZ,
                opacity: (index: number) =>
                  index === focusIndex ? 1 : focus.restOpacity,
                duration: focus.duration,
                ease: "power2.inOut",
                immediateRender: false,
              },
              focus.start + focusIndex * focus.step,
            );
          });

          tl.to(
            cards,
            {
              scale: 1,
              z: 0,
              opacity: 1,
              xPercent: (index: number) =>
                (index - 2) * HERO_CONFIG.deck.rowStepPercent,
              duration: focus.releaseDuration,
              ease: "power2.inOut",
              immediateRender: false,
            },
            focus.releaseAt,
          ).to(
            deck,
            {
              xPercent: HERO_CONFIG.deck.rowShiftPercent,
              scale: HERO_CONFIG.deck.rowScale,
              duration: focus.releaseDuration,
              ease: "power2.inOut",
              immediateRender: false,
            },
            focus.releaseAt,
          );

          return () => {
            section.dataset.pinned = "false";
          };
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative isolate mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 pb-20 pt-32 md:px-8 md:pt-36"
    >
      {/* Vignette + text-side scrim keep every label on a dark, auditable
          background (WCAG AA) while the background stays full-bleed. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[radial-gradient(130%_100%_at_50%_46%,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.4)_66%,rgba(0,0,0,0.72)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(90deg,rgba(0,0,0,0.34)_0%,rgba(0,0,0,0.44)_16%,rgba(0,0,0,0.2)_38%,rgba(0,0,0,0.16)_58%,rgba(0,0,0,0.4)_100%)]"
      />

      {/* Banner background ported from the `portfolio_nguyen copy` build: a
          full-bleed 72px grid with a radial mask. Stars and the pointer swarm
          still come from the site-wide CosmicField. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)",
        }}
      />
      {/* Violet spotlight that trails the pointer inside the hero. */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 hidden h-[520px] w-[520px] rounded-full opacity-0 md:block"
        style={{
          background: "radial-gradient(circle, rgba(177,140,255,0.15), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-44 w-screen -translate-x-1/2 bg-gradient-to-b from-transparent to-background"
      />

      <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="flex flex-col items-start">
          <span
            data-hero-fade
            className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface/70 px-3.5 py-1.5 text-sm text-muted-foreground "
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-primary/50" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {t("hero.badge")}
          </span>

          <h1
            ref={headingRef}
            data-hero-name
            className="mt-6 font-display text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-foreground"
          >
            {profile.name}
          </h1>

          <p
            data-hero-fade
            className="mt-4 font-display text-xl font-medium tracking-[-0.01em] text-muted-foreground md:text-2xl"
          >
            <span className="text-accent-gradient">{profile.role}</span> {t("hero.tagline")}
          </p>

          <p
            data-hero-fade
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {t("hero.intro")}
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => scrollTo("#projects")}>
              {t("hero.viewProjects")}
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </Button>
            <Button size="lg" variant="ghost" href={cv.href}>
              <FileText size={18} weight="bold" aria-hidden="true" />
              {t("hero.viewCv")}
            </Button>
          </div>

          <ul data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <li>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors duration-200 hover:text-primary-text"
              >
                <GithubLogo size={18} weight="bold" aria-hidden="true" />
                {profile.githubHandle}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors duration-200 hover:text-primary-text"
              >
                <LinkedinLogo size={18} weight="bold" aria-hidden="true" />
                {profile.linkedinHandle}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors duration-200 hover:text-primary-text"
              >
                <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                {profile.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-muted-foreground">
              <MapPin size={18} weight="bold" aria-hidden="true" />
              {profile.location}
            </li>
          </ul>

          {/* Metrics revealed halfway through the pinned deck scroll. */}
          <dl
            data-hero-stats
            className="mt-8 flex w-full max-w-md gap-8 border-t border-border/70 pt-5"
          >
            {stats.slice(0, 2).map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-0.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] leading-snug text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Four capability cards + the profile card, ported from the
            `portfolio_nguyen copy` hero. The deck owns its own hover tilt; the
            section's pinned scroll fans it out and flattens it into a row. */}
        <div className="relative min-w-0">
          <StackDeck />
        </div>
      </div>
    </section>
  );
}
