// {{< ml/trust-map >}}: the points drop in, one after another, when the map
// scrolls into view. Armed (hidden) as soon as the script runs, so the
// entrance is never seen half-done; with reduced motion nothing is armed and
// the static SVG from layouts/shortcodes/ml/trust-map.html stays as it is.

export function armTrustMap(root: HTMLElement | null): void {
  if (!root || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  root.classList.add('is-armed');
}

export function showTrustMap(root: HTMLElement): void {
  // Two frames: the armed state has to paint once before the transition can start from it.
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-live')));
}
