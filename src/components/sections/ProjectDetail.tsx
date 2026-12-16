"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  GithubLogo,
  LockKey,
  MapPin,
} from "@phosphor-icons/react";
import { projects as projectsEn } from "@/data/cv";
import { projectVi } from "@/data/cv.vi";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { BackLink } from "@/components/ui/BackLink";
import { ZoomableShot } from "@/components/ui/ZoomableShot";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";

/**
 * Case-study body. Server page owns routing/metadata; this component owns the
 * translated strings so the page follows the site-wide locale switch.
 */
export function ProjectDetail({ slug }: { slug: string }) {
  const { t, content } = useLocale();
  const projects = content.projects;

  const project = projects.find((item) => item.slug === slug) ?? projectsEn.find((item) => item.slug === slug);
  if (!project) return null;

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const overlay = projectVi[slug];

  return (
    <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <BackLink
            href="/#projects"
            className="inline-flex h-11 min-w-11 items-center gap-2 rounded-pill px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            <span>{t("detail.allProjects")}</span>
          </BackLink>

          <div className="flex items-center gap-2">
            <LocaleSwitch className="hidden sm:inline-flex" />
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-pill bg-primary px-4 text-sm font-semibold text-on-primary transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                <span className="hidden sm:inline">{t("detail.liveDemo")}</span>
                <span className="sr-only sm:hidden">{t("detail.openLiveDemo")}</span>
              </a>
            ) : (
              <span className="inline-flex h-11 items-center gap-2 rounded-pill border border-border bg-surface/70 px-4 text-sm font-medium text-muted-foreground">
                <LockKey size={16} weight="bold" aria-hidden="true" />
                {t("detail.privateBuild")}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            {t("detail.project")} {String(currentIndex + 1).padStart(2, "0")} · {project.role} ·{" "}
            {project.period}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
            {project.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Chip key={tag} tone="primary">
                {tag}
              </Chip>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <figure className="overflow-hidden rounded-card border border-border bg-surface/70 shadow-soft">
            <div className="border-b border-border">
              <ZoomableShot
                src={project.image.src}
                alt={project.image.alt}
                caption={project.summary}
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-muted-foreground">
              <span>{project.image.alt}</span>
              <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.14em]">
                <MapPin size={12} weight="bold" aria-hidden="true" />
                {content.profile.location}
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {project.gallery?.map((group) => (
          <section key={group.id} aria-labelledby={`gallery-${group.id}`} className="mt-16">
            <Reveal>
              <div className="flex flex-col gap-2 border-t border-border/70 pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-text">
                  {t("detail.walkthrough")}
                </p>
                <h2
                  id={`gallery-${group.id}`}
                  className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground"
                >
                  {group.title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {group.shots.map((shot) => (
                <Reveal key={shot.src} className={shot.wide ? "sm:col-span-2" : undefined}>
                  <figure className="group/shot flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface/70 shadow-soft transition-colors duration-300 hover:border-line-strong">
                    <div className="border-b border-border">
                      <ZoomableShot
                        src={shot.src}
                        alt={shot.alt}
                        caption={shot.caption}
                        sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                    <figcaption className="flex-1 px-4 py-3 text-[13px] leading-relaxed text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-10">
            <Reveal>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                {t("detail.whatIBuilt")}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                  >
                    <Check
                      size={17}
                      weight="bold"
                      className="mt-1 shrink-0 text-primary-text"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
                {t("detail.howItWorks")}
              </h2>
              <ol className="mt-4 flex flex-col gap-4">
                {project.flow.map((step, index) => (
                  <li key={step} className="flex gap-3.5">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-border bg-surface/70 font-mono text-[11px] text-muted-foreground">
                      {index + 1}
                    </span>
                    <span className="text-[15px] leading-relaxed text-muted-foreground">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <aside className="flex flex-col gap-6">
            <Reveal>
              <div className="rounded-card border border-border bg-surface/70 p-5">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t("detail.stack")}
                </h2>
                <dl className="mt-4 flex flex-col gap-4">
                  {project.stack.map((group) => (
                    <div key={group.label}>
                      <dt className="text-xs font-medium text-foreground">{group.label}</dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-pill border border-border bg-background/60 px-2.5 py-0.5 text-[11px] text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-card border border-border bg-surface/70 p-5">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t("detail.outcome")}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.outcome}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-card border border-border bg-surface/70 p-5">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t("detail.links")}
                </h2>
                <div className="mt-3 flex flex-col gap-2">
                  {project.repos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary-text"
                    >
                      <GithubLogo size={16} weight="bold" aria-hidden="true" />
                      {overlay?.repos?.find((item) => item.url === repo.url)?.label ?? repo.label}{" "}
                      {t("detail.repository")}
                      <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                    </a>
                  ))}
                  {project.repos.length === 0 ? (
                    <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                      <LockKey size={16} weight="bold" aria-hidden="true" />
                      {t("detail.privateSource")}
                    </p>
                  ) : null}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-primary-text"
                    >
                      <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                      {t("detail.liveDeployment")}
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row sm:items-center">
          <BackLink
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            {t("detail.backToAll")}
          </BackLink>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary-text"
          >
            {t("detail.next")}: {nextProject.name}
            <ArrowRight
              size={16}
              weight="bold"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </main>
    </div>
  );
}
