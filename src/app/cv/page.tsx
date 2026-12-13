import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowSquareOut, DownloadSimple, FileText } from "@phosphor-icons/react/dist/ssr";
import { cv, profile } from "@/data/cv";

export const metadata: Metadata = {
  title: `CV — ${profile.name}`,
  description: `Curriculum Vitae of ${profile.name}, ${profile.role}. View the full resume inline.`,
  openGraph: {
    title: `CV — ${profile.name}`,
    description: `${profile.role} — Java / Spring Boot, React & Next.js.`,
    type: "website",
  },
};

/**
 * Dedicated CV viewer — content-first, minimal chrome, predictable back.
 * Renders a high-res page raster so the document is readable on every device
 * (native PDF iframes are unreliable on mobile Safari / Chromium embeds).
 * Matches the site design system rather than inventing a second palette.
 */
export default function CvPage() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <Link
            href="/"
            className="inline-flex h-11 min-w-11 cursor-pointer items-center gap-2 rounded-pill px-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            <span>Back</span>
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
                Curriculum Vitae
              </p>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                {profile.name} · {profile.role}
              </p>
            </div>
          </div>

          <a
            href={cv.file}
            download={cv.fileName}
            className="inline-flex h-11 min-w-11 cursor-pointer items-center gap-2 rounded-pill border border-border bg-surface/70 px-3 text-sm font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4"
          >
            <DownloadSimple size={16} weight="bold" aria-hidden="true" />
            <span className="hidden sm:inline">Download</span>
            <span className="sr-only sm:hidden">Download CV</span>
          </a>
        </div>
      </header>

      <main className="relative mx-auto w-full max-w-4xl flex-1 px-3 py-5 sm:px-6 sm:py-8">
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
                alt={`Curriculum Vitae of ${profile.name}, ${profile.role} — page ${index + 1} of ${cv.pages.length}`}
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
            Open original PDF
          </a>
          <p className="text-center text-sm text-muted-foreground">
            Prefer a file? Use Download in the header.
          </p>
        </div>
      </main>
    </div>
  );
}
