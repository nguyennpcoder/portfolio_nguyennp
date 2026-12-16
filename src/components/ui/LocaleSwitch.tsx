"use client";

import { Translate } from "@phosphor-icons/react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/utils";

/**
 * Compact EN / VI switch. Two segments rather than a dropdown: the choice is
 * visible at a glance and reachable with one tap on mobile.
 */
export function LocaleSwitch({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t("locale.label")}
      className={cn(
        "inline-flex h-9 items-center rounded-pill border border-border bg-surface/70 p-0.5",
        className,
      )}
    >
      <Translate
        size={14}
        weight="bold"
        className="mx-1.5 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      {(["en", "vi"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            aria-label={code === "en" ? t("locale.switchToEn") : t("locale.switchToVi")}
            className={cn(
              "h-8 cursor-pointer rounded-pill px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "bg-primary text-on-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {code === "en" ? t("locale.en") : t("locale.vi")}
          </button>
        );
      })}
    </div>
  );
}
