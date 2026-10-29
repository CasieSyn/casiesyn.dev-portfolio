// Animations are created only while this query matches, so a visitor with
// "reduce motion" switched on gets every element in its normal, visible state.
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
