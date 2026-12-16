/**
 * Motion values for the hero deck, ported from the `portfolio_nguyen copy`
 * build. Everything here is transform/opacity only, so the pinned scroll
 * choreography never triggers layout.
 */
export const HERO_CONFIG = {
  deck: {
    /**
     * Static stack (also the paint-time CSS state before JS boots). Index 4 is
     * the portrait card at the front of the pile.
     */
    initial: [
      { x: 0, y: 40, z: -176, rotate: -2.4 },
      { x: 18, y: 26, z: -132, rotate: 1.6 },
      { x: 36, y: 12, z: -88, rotate: -1.2 },
      { x: 54, y: -2, z: -44, rotate: 2 },
      { x: 72, y: -16, z: 0, rotate: 0 },
    ],
    /** 0 → 50% scroll: cards spread on the Z axis around the portrait. */
    fan: [
      { x: -128, y: -98, z: 110, rotate: -3 },
      { x: 132, y: -70, z: 50, rotate: 2.6 },
      { x: -140, y: 70, z: 20, rotate: -2.2 },
      { x: 138, y: 86, z: -20, rotate: 3 },
      { x: 0, y: 0, z: 178, rotate: 0 },
    ],
    /** 50 → 100%: flat row. Step is a percentage of each card width. */
    rowStepPercent: 70,
    rowShiftPercent: -80,
    rowScale: 0.84,
    rotateY: -25,
    tiltMax: 8,
    tiltDuration: 0.6,
    tiltEase: "power3.out",
    /**
     * Post-row showcase: the row regathers into one stack, then each card is
     * brought forward in turn (others recede) before the deck settles back into
     * the row and the pin releases.
     */
    focus: {
      gatherAt: 0.92,
      gatherDuration: 0.22,
      start: 1.18,
      step: 0.26,
      duration: 0.16,
      cardScale: 1.26,
      cardZ: 90,
      restScale: 0.82,
      restOpacity: 0.16,
      restZ: -70,
      releaseAt: 2.52,
      releaseDuration: 0.28,
      scrollLengthPercent: 220,
    },
  },
} as const;

/** Card stack offsets as CSS custom properties (server-safe). */
export function stackStyle(index: number): Record<string, string> {
  const item = HERO_CONFIG.deck.initial[index] ?? HERO_CONFIG.deck.initial[0];
  return {
    "--sx": item.x + "px",
    "--sy": item.y + "px",
    "--sz": item.z + "px",
    "--sr": item.rotate + "deg",
  };
}
