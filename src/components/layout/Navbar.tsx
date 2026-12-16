"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { EnvelopeSimple, FileText, List, X } from "@phosphor-icons/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useActiveSection } from "@/lib/hooks";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Avatar } from "@/components/ui/Avatar";
import { LocaleSwitch } from "@/components/ui/LocaleSwitch";
import { cn } from "@/lib/utils";

const NAV_IDS = ["home", "about", "skills", "projects", "education", "contact"] as const;
const NAV_KEYS = [
  "nav.home",
  "nav.about",
  "nav.skills",
  "nav.projects",
  "nav.education",
  "nav.contact",
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const { scrollTo, stop, start } = useSmoothScroll();
  const { t, content } = useLocale();
  const scrollTimer = useRef<number | null>(null);
  const navItems = NAV_IDS.map((id, index) => ({ id, label: t(NAV_KEYS[index]) }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    if (open) {
      stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      start();
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open, stop, start]);

  useEffect(() => {
    return () => {
      if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current);
    };
  }, []);

  const go = (id: string) => {
    const wasOpen = open;
    // Resume Lenis + unlock overflow before the jump. While the sheet is open
    // Lenis is stopped and `scrollTo` would otherwise be a no-op on mobile.
    start();
    document.documentElement.style.overflow = "";
    setOpen(false);

    if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current);

    const run = () => scrollTo(`#${id}`);

    if (wasOpen) {
      // Wait one paint after unlock so layout/overflow settle, then scroll.
      scrollTimer.current = window.setTimeout(run, 60);
    } else {
      run();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 md:pt-4">
      <nav
        aria-label={t("nav.primary")}
        className={cn(
          "flex w-full max-w-6xl items-center justify-between gap-2 rounded-pill px-2.5 py-2.5 transition-all duration-300 md:gap-4 md:px-4",
          scrolled ? "glass-strong" : "border border-transparent",
        )}
      >
        <button
          type="button"
          onClick={() => go("home")}
          className="group flex h-11 cursor-pointer items-center gap-2.5 rounded-pill pl-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Avatar size="sm" priority className="transition-transform duration-300 group-hover:-rotate-6" />
          <span className="hidden max-w-[11rem] truncate font-display text-sm font-semibold tracking-[-0.01em] text-foreground sm:block">
            {content.profile.name}
          </span>
          {/* Name comes from the content, so the accessible name always contains
              the visible label (WCAG 2.5.3). */}
          <span className="sr-only">— {t("nav.backToTop")}</span>
        </button>

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative cursor-pointer whitespace-nowrap rounded-pill px-2.5 py-2 text-sm font-medium leading-none transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-3.5",
                    isActive
                      ? "text-primary-text"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300 xl:inset-x-3.5",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={content.cv.href}
            prefetch={false}
            className="hidden h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-pill border border-border bg-surface/70 px-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex xl:px-4"
          >
            <FileText size={16} weight="bold" aria-hidden="true" />
            <span className="hidden md:inline">{t("nav.viewCv")}</span>
          </Link>
          <button
            type="button"
            onClick={() => go("contact")}
            className="hidden h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-pill bg-primary px-3.5 text-sm font-medium text-on-primary shadow-soft transition-all duration-200 hover:bg-primary-hover hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:inline-flex xl:px-4"
          >
            <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
            {t("nav.talk")}
          </button>

          <LocaleSwitch className="hidden shrink-0 sm:inline-flex" />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.menuClose") : t("nav.menuOpen")}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-border bg-surface/70 text-foreground transition-colors duration-200 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        hidden={!open}
        className={cn(
          "fixed inset-x-4 top-20 z-40 origin-top rounded-card p-2.5 lg:hidden",
          open ? "glass-strong" : "",
        )}
      >
        <ul className="flex flex-col">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                className={cn(
                  "w-full cursor-pointer rounded-xl px-4 py-3 text-left text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active === item.id
                    ? "bg-primary-tint text-primary-text"
                    : "text-foreground hover:bg-surface-muted",
                )}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-2 px-1">
          <LocaleSwitch className="w-full justify-center sm:hidden" />
        </div>
        <div className="mt-2 flex gap-2 px-1 pb-1">
          <Link
            href={content.cv.href}
            prefetch={false}
            onClick={() => {
              start();
              document.documentElement.style.overflow = "";
              setOpen(false);
            }}
            className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-pill border border-border bg-surface text-sm font-medium text-foreground"
          >
            <FileText size={16} weight="bold" aria-hidden="true" />
            {t("nav.viewCv")}
          </Link>
          <button
            type="button"
            onClick={() => go("contact")}
            className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-pill bg-primary text-sm font-medium text-on-primary"
          >
            <EnvelopeSimple size={16} weight="bold" aria-hidden="true" />
            {t("nav.contact")}
          </button>
        </div>
      </div>
    </header>
  );
}
