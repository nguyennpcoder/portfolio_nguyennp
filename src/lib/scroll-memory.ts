/**
 * Remembers where the visitor was inside the pinned Projects track so that
 * returning from a project detail page lands on the same card instead of the
 * top of the hero. sessionStorage (not localStorage) so a fresh tab starts
 * clean.
 */

const SCROLL_KEY = "portfolio:projects-scroll";
const RETURN_KEY = "portfolio:projects-return";

/** Call right before navigating into a project detail page. */
export function rememberProjectsScroll() {
  try {
    sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
  } catch {
    /* Storage can be blocked — the fallback link still works. */
  }
}

/**
 * Call from the detail page's back control. Returns true when a saved position
 * exists (so the caller should do a history back), false when the visitor
 * landed on the detail page directly.
 */
export function markProjectsReturn(): boolean {
  try {
    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved === null) return false;
    sessionStorage.setItem(RETURN_KEY, saved);
    return true;
  } catch {
    return false;
  }
}

/** Read and clear the pending restore position, if any. */
export function takeProjectsReturn(): number | null {
  try {
    const raw = sessionStorage.getItem(RETURN_KEY);
    if (raw === null) return null;
    sessionStorage.removeItem(RETURN_KEY);
    const y = Number(raw);
    return Number.isFinite(y) ? y : null;
  } catch {
    return null;
  }
}
