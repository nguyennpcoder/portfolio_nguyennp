"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  Phone,
} from "@phosphor-icons/react";
import {
  certificates,
  education,
  interests,
  profile,
  projects,
  skillGroups,
} from "@/data/cv";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function CvDocument() {
  return (
    <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-28 md:px-8 md:pt-32">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-pill border border-border bg-surface/70 px-4 text-sm font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            Back to portfolio
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Curriculum Vitae
          </p>
        </div>
      </Reveal>

      {/* Identity */}
      <Reveal className="mt-10">
        <section className="glass overflow-hidden rounded-card p-6 md:p-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex min-w-0 items-start gap-4 md:gap-5">
              <Avatar size="lg" priority />
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  Fullstack Developer
                </p>
                <h1 className="mt-2 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
                  {profile.name}
                </h1>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Java 17 / Spring Boot 3 · React &amp; Next.js · Secure APIs · Kafka &amp; Redis ·
                  Multi-gateway payments
                </p>
              </div>
            </div>

            <ul className="flex shrink-0 flex-col gap-2.5 text-sm text-muted-foreground md:min-w-[15rem]">
              <li className="inline-flex items-center gap-2">
                <MapPin size={16} weight="bold" className="text-primary-text" aria-hidden="true" />
                {profile.location}
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-primary-text"
                >
                  <EnvelopeSimple size={16} weight="bold" className="text-primary-text" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-primary-text"
                >
                  <Phone size={16} weight="bold" className="text-primary-text" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-primary-text"
                >
                  <GithubLogo size={16} weight="bold" className="text-primary-text" aria-hidden="true" />
                  {profile.githubHandle}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-primary-text"
                >
                  <LinkedinLogo size={16} weight="bold" className="text-primary-text" aria-hidden="true" />
                  {profile.linkedinHandle}
                </a>
              </li>
            </ul>
          </div>
        </section>
      </Reveal>

      {/* Summary */}
      <Reveal className="mt-14">
        <CvSection eyebrow="01" title="Summary">
          <p className="max-w-3xl text-base leading-relaxed text-foreground/90 md:text-lg md:leading-relaxed">
            {profile.about}
          </p>
        </CvSection>
      </Reveal>

      {/* Skills */}
      <Reveal className="mt-14" stagger={0.06}>
        <CvSection eyebrow="02" title="Skills">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <article
                key={group.id}
                className="rounded-card border border-border bg-surface/70 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-line-strong"
              >
                <h3 className="font-display text-base font-semibold text-foreground">
                  {group.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item} tone="primary">
                      {item}
                    </Chip>
                  ))}
                </div>
                {group.note ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{group.note}</p>
                ) : null}
              </article>
            ))}
          </div>
        </CvSection>
      </Reveal>

      {/* Experience / Projects */}
      <Reveal className="mt-14">
        <CvSection eyebrow="03" title="Experience">
          <ol className="relative space-y-6 border-l border-border pl-6 md:pl-8">
            {projects.map((project) => (
              <li key={project.slug} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.91rem] top-2 size-2.5 rounded-full bg-primary md:-left-[2.41rem]"
                />
                <article className="rounded-card border border-border bg-surface/70 p-5 md:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm text-primary-text">{project.role}</p>
                    </div>
                    <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {project.period}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.55em] before:size-1.5 before:rounded-full before:bg-accent-text/80"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>

                  {(project.demo || project.repos.length > 0) && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-pill border border-border bg-background/40 px-3.5 text-xs font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:text-primary-text"
                        >
                          Live demo
                          <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.repos.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-pill border border-border bg-background/40 px-3.5 text-xs font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:text-primary-text"
                        >
                          {repo.label}
                          <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </CvSection>
      </Reveal>

      {/* Education & Certificates */}
      <Reveal className="mt-14" stagger={0.08}>
        <CvSection eyebrow="04" title="Education & Certificates">
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((entry) => (
              <article
                key={entry.org}
                className="rounded-card border border-border bg-surface/70 p-5 md:p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Education
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {entry.org}
                </h3>
                <p className="mt-1 text-sm text-primary-text">{entry.detail}</p>
                <p className="mt-3 text-xs text-muted-foreground">{entry.period}</p>
              </article>
            ))}
            {certificates.map((entry) => (
              <article
                key={entry.org}
                className="rounded-card border border-border bg-surface/70 p-5 md:p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  Certificate
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {entry.org}
                </h3>
                <p className="mt-1 text-sm text-primary-text">{entry.detail}</p>
                <p className="mt-3 text-xs text-muted-foreground">{entry.period}</p>
              </article>
            ))}
          </div>
        </CvSection>
      </Reveal>

      {/* Interests */}
      <Reveal className="mt-14">
        <CvSection eyebrow="05" title="Interests">
          <div className="flex flex-wrap gap-2">
            {interests.map((item) => (
              <Chip key={item.label} tone="accent">
                {item.label}
              </Chip>
            ))}
          </div>
        </CvSection>
      </Reveal>

      {/* CTA */}
      <Reveal className="mt-16">
        <section className="glass overflow-hidden rounded-card p-6 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
                Let&apos;s build something reliable.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
                Open to fullstack roles and freelance work. Reach out and I&apos;ll reply quickly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" href={`mailto:${profile.email}`}>
                <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
                Send an email
              </Button>
              <Button size="lg" variant="ghost" href="/#contact">
                Portfolio contact
              </Button>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

function CvSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-6 flex items-end gap-4 md:mb-8">
        <span className="font-mono text-xs tracking-[0.16em] text-accent-text">{eyebrow}</span>
        <div className="h-px flex-1 bg-gradient-to-r from-line-strong to-transparent" />
        <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground md:text-3xl">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
