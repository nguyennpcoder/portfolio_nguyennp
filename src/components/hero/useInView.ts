"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  rootMargin?: string;
  threshold?: number;
  /** Stop observing after the first intersection (one-shot reveals). */
  once?: boolean;
};

/**
 * IntersectionObserver wrapper. Returns a ref plus a boolean, never a scroll
 * listener, so the page never re-renders on scroll frames.
 */
export function useInView<T extends Element>({
  rootMargin = "120px 0px",
  threshold = 0,
  once = false,
}: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Ancient browser without IntersectionObserver: leave the default
    // "inactive" so CSS loop-gating simply parks the motion.
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once]);

  return { ref, inView };
}
