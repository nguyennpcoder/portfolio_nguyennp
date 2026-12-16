import { prefersReducedMotion } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-state";

/**
 * Page-wide scroll-linked motion, transform-only so text keeps its audited
 * colour and contrast at every scroll position:
 *
 * - `[data-drift="16"]` — element floats from +16px to −16px across the
 *   viewport pass (soft parallax between eyebrow / title / description).
 * - `[data-scale="0.97"]` — element eases from 97% to 100% as it enters,
 *   which reads as the card "settling" into place.
 *
 * Implemented as one `requestAnimationFrame` loop that writes transforms
 * directly, rather than one ScrollTrigger + tween per element. That is the
 * difference between ~40 scrub triggers and a single pass, and it is what
 * makes the page feel light while scrolling.
 */

type DriftItem = {
  el: HTMLElement;
  amount: number;
  /** Document-space top and height, cached until the next re-measure. */
  top: number;
  height: number;
};

type ScaleItem = {
  el: HTMLElement;
  from: number;
  top: number;
  height: number;
  /** Only animate while it is genuinely settling into view. */
  done: boolean;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function setupScrollFx(): () => void {
  if (prefersReducedMotion()) return () => {};

  const driftList = Array.from(document.querySelectorAll<HTMLElement>("[data-drift]"));
  const scaleList = Array.from(document.querySelectorAll<HTMLElement>("[data-scale]"));
  if (driftList.length === 0 && scaleList.length === 0) return () => {};

  const drift: DriftItem[] = driftList.map((el) => ({
    el,
    amount: Number(el.dataset.drift) || 16,
    top: 0,
    height: 1,
  }));

  const scaled: ScaleItem[] = scaleList.map((el) => ({
    el,
    from: Number(el.dataset.scale) || 0.97,
    top: 0,
    height: 1,
    done: false,
  }));

  // Promote to a compositor layer once, not per frame.
  for (const item of drift) item.el.style.willChange = "transform";

  const measure = () => {
    for (const item of drift) {
      const rect = item.el.getBoundingClientRect();
      item.top = rect.top + window.scrollY;
      item.height = rect.height || 1;
    }
    for (const item of scaled) {
      const rect = item.el.getBoundingClientRect();
      item.top = rect.top + window.scrollY;
      item.height = rect.height || 1;
      item.done = false;
    }
  };

  let raf = 0;
  let lastY = Number.NaN;
  let lastVh = 0;

  const frame = () => {
    raf = requestAnimationFrame(frame);

    const vh = window.innerHeight;
    const y = scrollState.y;

    // Skip the whole pass when neither the scroll position nor the viewport
    // changed — idle frames cost nothing.
    if (y === lastY && vh === lastVh) return;
    lastY = y;
    lastVh = vh;

    for (const item of drift) {
      // Progress 0 when the element's top hits the viewport bottom, 1 when its
      // bottom leaves the viewport top.
      const p = clamp01((y + vh - item.top) / (vh + item.height));
      const offset = item.amount * (1 - p * 2);
      item.el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    }

    for (const item of scaled) {
      if (item.done) continue;
      const p = clamp01((y + vh - item.top) / (vh * 0.48));
      const scale = item.from + (1 - item.from) * p;
      item.el.style.transform = `scale(${scale.toFixed(4)})`;
      if (p >= 1) {
        item.done = true;
        item.el.style.transform = "";
        item.el.style.willChange = "";
      }
    }
  };

  measure();
  raf = requestAnimationFrame(frame);

  // Layout shifts (fonts, images, locale switch) invalidate the cached tops.
  const remeasure = () => measure();
  window.addEventListener("resize", remeasure, { passive: true });
  window.addEventListener("load", remeasure);
  const remeasureTimer = window.setTimeout(remeasure, 400);
  const observer = new ResizeObserver(remeasure);
  observer.observe(document.body);

  return () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(remeasureTimer);
    window.removeEventListener("resize", remeasure);
    window.removeEventListener("load", remeasure);
    observer.disconnect();
    for (const item of drift) {
      item.el.style.transform = "";
      item.el.style.willChange = "";
    }
    for (const item of scaled) {
      item.el.style.transform = "";
      item.el.style.willChange = "";
    }
  };
}
