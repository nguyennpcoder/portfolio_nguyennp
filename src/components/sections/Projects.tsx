"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, GithubLogo, LockKey, Plus, Sparkle, X } from "@phosphor-icons/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { rememberProjectsScroll, takeProjectsReturn } from "@/lib/scroll-memory";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";

/**
 * macOS Safari-style tab strip used as the top chrome of each project card.
 * Decorative: it frames the real screenshot like a browser window without
 * pretending to be interactive browser UI.
 */
function BrowserTabBar({ title }: { title: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-10 shrink-0 items-end border-b border-border bg-background-subtle/90 px-3"
    >
      {/* Traffic lights */}
      <div className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>

      {/* Active tab, bottom edge blending into the page below */}
      <div className="safari-tab relative ml-14 flex h-7 min-w-0 max-w-[62%] items-center gap-2 border border-b-0 border-border px-2.5">
        <span className="size-3 shrink-0 rounded-[4px] bg-gradient-to-br from-violet-400 to-azure-400" />
        <span className="truncate font-mono text-[10px] tracking-[0.02em] text-foreground/75">
          {title}
        </span>
        <X size={10} weight="bold" className="shrink-0 text-muted-foreground/60" />
      </div>

      {/* New tab */}
      <span className="absolute right-3 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-md text-muted-foreground/70">
        <Plus size={12} weight="bold" />
      </span>
    </div>
  );
}

/**
 * Pinned horizontal track on desktop: the five project cards slide right-to-
 * left as the page scrolls, each one a single link into its case-study page.
 * Mobile and reduced motion get a native vertical stack instead.
 *
 * The scroll position inside the track is remembered in sessionStorage, so
 * coming back from a detail page resumes on the card the visitor left from.
 */
export function Projects() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { t, content } = useLocale();
  const projects = content.projects;

  // Restore the position the visitor left from. The page can be re-entered
  // two ways: a hard load (effect runs once) or a client-side `router.back()`
  // into Next's cached route (only `popstate` fires). The position is applied
  // repeatedly while ScrollTrigger re-pins the track, so the final write wins
  // over any native scroll restoration.
  useEffect(() => {
    const restore = () => {
      const target = takeProjectsReturn();
      if (target === null) return;

      const apply = () => {
        window.scrollTo({ top: target, behavior: "auto" });
        ScrollTrigger.refresh();
      };

      [0, 60, 160, 320, 640, 1000].forEach((delay) => window.setTimeout(apply, delay));
    };

    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  useGSAP(
    () => {
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const getScrollAmount = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 64);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${getScrollAmount()}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => {
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: pinRef },
  );

  return (
    <section id="projects" className="py-24 md:py-32 lg:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t("projects.eyebrow")}
            title={t("projects.title")}
            description={t("projects.description")}
          />
        </Reveal>
        <Reveal className="hidden shrink-0 lg:block">
          <span className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface/70 px-4 py-2 text-xs text-muted-foreground">
            <Sparkle size={14} weight="bold" className="text-accent-text" aria-hidden="true" />
            {t("projects.hint")}
          </span>
        </Reveal>
      </div>

      <div
        ref={pinRef}
        className="mt-10 lg:mt-0 lg:flex lg:h-svh lg:items-center lg:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex flex-col gap-5 px-6 md:px-8 lg:w-max lg:flex-row lg:items-stretch lg:gap-6"
        >
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className="lg:w-[min(78vw,420px)] lg:shrink-0"
            >
              <Link
                href={`/projects/${project.slug}`}
                onClick={rememberProjectsScroll}
                aria-label={`${project.name} — ${t("projects.cardAria")}`}
                className="group/card relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface/85 shadow-soft outline-none transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-lift focus-visible:-translate-y-1 focus-visible:border-line-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <BrowserTabBar title={project.name} />

                <div className="relative h-[clamp(9rem,20svh,13rem)] shrink-0 overflow-hidden border-b border-border">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 1024px) 420px, 92vw"
                    className="object-cover object-top opacity-85 transition-all duration-700 ease-out group-hover/card:scale-[1.05] group-hover/card:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-surface/85 via-transparent to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 top-3.5 flex h-7 items-center rounded-pill border border-white/10 bg-background/70 px-3 font-mono text-[10px] tracking-[0.2em] text-foreground "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {project.role} · {project.period}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-foreground md:text-2xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Chip key={tag} tone="primary" className="px-2.5 py-0.5 text-[11px]">
                        {tag}
                      </Chip>
                    ))}
                    {project.tags.length > 3 ? (
                      <span className="inline-flex items-center rounded-pill border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        +{project.tags.length - 3}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-text">
                      {t("projects.viewCase")}
                      <ArrowRight
                        size={15}
                        weight="bold"
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover/card:translate-x-0.5"
                      />
                    </span>
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      {project.repos.length > 0 ? (
                        <GithubLogo size={16} weight="bold" aria-hidden="true" />
                      ) : (
                        <LockKey size={16} weight="bold" aria-hidden="true" />
                      )}
                      {project.demo ? (
                        <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                      ) : null}
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}

          <div className="flex lg:w-[min(56vw,320px)] lg:shrink-0">
            <div className="ring-gradient flex w-full flex-col items-start justify-center gap-5 rounded-card p-8">
              <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
                {t("projects.ctaTitle")}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t("projects.ctaBody")}
              </p>
              <Button onClick={() => scrollTo("#contact")}>
                {t("projects.ctaButton")}
                <ArrowRight size={18} weight="bold" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
