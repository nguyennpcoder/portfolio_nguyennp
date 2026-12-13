import type { CSSProperties, ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";
import { stackStyle } from "../hero.config";

/**
 * Shared glass card. The 1px gradient edge is a masked pseudo-element, which
 * keeps the fill at rgba(255,255,255,.04) without any backdrop-filter blur.
 */
export function CardShell({
  index,
  label,
  meta,
  children,
  footer,
  className,
  rootRef,
}: {
  index: number;
  label: string;
  meta?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  rootRef?: Ref<HTMLElement>;
}) {
  return (
    <article
      ref={rootRef}
      data-deck-card
      aria-label={label}
      style={stackStyle(index) as CSSProperties}
      className={cn("deck-card", className)}
    >
      <div className="deck-card-inner">
        <header className="deck-card-head">
          <span className="deck-card-label">{label}</span>
          {meta ? <span className="deck-card-meta">{meta}</span> : null}
        </header>
        <div className="deck-card-body">{children}</div>
        {footer ? <footer className="deck-card-foot">{footer}</footer> : null}
      </div>
    </article>
  );
}
