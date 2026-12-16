"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowSquareOut, DownloadSimple, FileText } from "@phosphor-icons/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";

/**
 * CV viewer body. The raster pages are locale-independent; only the chrome
 * follows the site-wide language switch.
 */
export function CvViewer() {
  const { t, content } = useLocale();
  const { profile, cv } = content;

  return (
    <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="inline-flex h-11 min-w-11 cursor-pointer items-center gap-2 rounded-pill px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            <span>{t("cv.back")}</span>
          </Link>

          <div className="flex min-w-0 items-center gap-2">
            <FileText
              size={18}
              weight="bold"
              className="shrink-0 text-primary-text"
              aria-hidden="true"
            />
            <div className="min-w-0 text-center sm:text-left">
              <p className="truncate font-display text-sm font-semibold tracking-[-0.01em] text-foreground">
                {t("cv.title")}
              </p>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                {profile.name} · {profile.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LocaleSwitch className="hidden sm:inline-flex" />
            <a
              href={cv.file}
              download={cv.fileName}
              className="inline-flex h-11 min-w-11 cursor-pointer items-center gap-2 rounded-pill border border-border bg-surface/70 px-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4"
            >
              <DownloadSimple size={16} weight="bold" aria-hidden="true" />
              <span className="hidden sm:inline">{t("cv.download")}</span>
              <span className="sr-only sm:hidden">{t("cv.downloadCv")}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-4xl flex-1 px-3 py-5 sm:px-6 sm:py-8">
        <div className="mb-4 sm:hidden">
          <LocaleSwitch className="w-full justify-center" />
        </div>

        <div className="flex flex-col gap-5 sm:gap-6">
          {cv.pages.map((page, index) => (
            <article
              key={page.src}
              className="overflow-hidden rounded-card border border-border bg-white shadow-soft"
            >
              <div
                className="pointer-events-none h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
                aria-hidden="true"
              />
              <Image
                src={page.src}
                alt={`${t("cv.title")} — ${profile.name}, ${profile.role} — ${t("cv.pageAlt")} ${index + 1} / ${cv.pages.length}`}
                width={page.width}
                height={page.height}
                priority={index === 0}
                className="h-auto w-full"
                sizes="(max-width: 896px) 100vw, 896px"
              />
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-center gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-center">
          <a
            href={cv.file}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-pill border border-border bg-surface/70 px-5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
            {t("cv.openOriginal")}
          </a>
          <p className="text-center text-sm text-muted-foreground">{t("cv.preferFile")}</p>
        </div>
      </main>
    </div>
  );
}
