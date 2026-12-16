"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowsOutSimple, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

type ZoomableShotProps = {
  src: string;
  alt: string;
  caption?: string;
  sizes?: string;
  priority?: boolean;
  /** Aspect box for the inline thumbnail. 16/9 by default. */
  aspect?: string;
  className?: string;
  /** Extra classes for the inline image itself (hover transforms etc.). */
  imageClassName?: string;
};

/**
 * Screenshot that opens a full-screen lightbox on click.
 *
 * The inline thumbnail stays a normal `next/image`; the lightbox renders the
 * same file at full size so the visitor can read UI detail a 480px tile hides.
 * Escape, backdrop click and the close button all dismiss it, focus returns to
 * the trigger, and body scroll is locked while open.
 */
export function ZoomableShot({
  src,
  alt,
  caption,
  sizes = "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw",
  priority = false,
  aspect = "16/9",
  className,
  imageClassName,
}: ZoomableShotProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Portals need a DOM target, which only exists after hydration. Reading it
  // through useSyncExternalStore keeps this out of an effect, so no state is
  // set during the render/commit cycle.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge screenshot: ${alt}`}
        className={cn(
          "group/zoom relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-none",
          className,
        )}
        style={{ aspectRatio: aspect }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn(
            "object-cover object-top transition-transform duration-700 ease-out group-hover/zoom:scale-[1.03]",
            imageClassName,
          )}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full border border-white/15 bg-background/70 text-foreground opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100"
        >
          <ArrowsOutSimple size={15} weight="bold" />
        </span>
      </button>

      {open && mounted
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={alt}
              className="fixed inset-0 z-[120] flex flex-col bg-background/95 backdrop-blur-sm"
            >
              <div className="flex shrink-0 items-start justify-between gap-4 px-4 py-3">
                <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {caption ?? alt}
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close enlarged screenshot"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface/80 text-foreground transition-colors duration-200 hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close enlarged screenshot"
                className="relative min-h-0 flex-1 cursor-zoom-out focus-visible:outline-none"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="100vw"
                  className="object-contain px-4 pb-5 sm:px-8 sm:pb-8"
                />
              </button>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
