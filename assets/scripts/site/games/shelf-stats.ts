// Impossible-list shelf overview. Each shelf header ([data-shelf-stats-open])
// names a hidden copy of its overview ([data-shelf-stats], rendered by
// layouts/partials/impossible-list/shelf-stats.html inside components/shelf.html).
// Both surfaces clone that copy: the desktop drawer (impossible-modal.ts) and the
// mobile top-nav panel (nav/nav.ts), so the numbers come from one render. This
// file then brings the clone to life: the vertical carousel's dots, the bars
// that grow as a page shows, the ring sweep and the finish-line calendar.

import { sweepMeters } from '../widgets/perf-meters';

export const SHELF_STATS_TRIGGER = '[data-shelf-stats-open]';

const YEAR_ROWS_MAX = 5;
const MONTHS = 12;
const DAY_MS = 86_400_000;

// One observer for whichever clone is showing; a new fill replaces it.
let pageObserver: IntersectionObserver | null = null;

export function isShelfStatsTrigger(trigger: HTMLElement): boolean {
  return trigger.hasAttribute('data-shelf-stats-open');
}

function sourceFor(trigger: HTMLElement): HTMLElement | null {
  const id = trigger.dataset.shelfStatsOpen ?? '';
  return document.querySelector<HTMLElement>(`[data-shelf-stats="${CSS.escape(id)}"]`);
}

// The overview's hidden heading, for the dialog's accessible name.
export function shelfStatsTitle(trigger: HTMLElement): string {
  return sourceFor(trigger)?.querySelector('h3')?.textContent?.trim() ?? '';
}

export function fillShelfStats(trigger: HTMLElement, slot: HTMLElement): void {
  slot.innerHTML = sourceFor(trigger)?.innerHTML ?? '';
  wireCarousel(slot);
  wireFinishLine(slot);
  sweepMeters(slot);
}

// Page the carousel by delta (arrow keys); false when there's no carousel.
export function stepShelfPage(slot: HTMLElement, delta: number): boolean {
  const pages = slot.querySelector<HTMLElement>('[data-shelf-pages]');
  if (!pages || !pages.clientHeight) return false;
  const count = pages.children.length;
  const next = Math.min(count - 1, Math.max(0, currentPage(pages) + delta));
  pages.scrollTo({ top: next * pages.clientHeight, behavior: 'smooth' });
  return true;
}

function currentPage(pages: HTMLElement): number {
  return Math.round(pages.scrollTop / Math.max(1, pages.clientHeight));
}

function wireCarousel(slot: HTMLElement): void {
  const pages = slot.querySelector<HTMLElement>('[data-shelf-pages]');
  if (!pages) return;
  const dots = Array.from(slot.querySelectorAll<HTMLButtonElement>('[data-shelf-dot]'));
  const pageEls = Array.from(pages.children) as HTMLElement[];

  const syncDots = (): void => {
    const active = currentPage(pages);
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
  };
  pages.addEventListener('scroll', syncDots, { passive: true });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      pages.scrollTo({ top: i * pages.clientHeight, behavior: 'smooth' });
    });
  });

  // [data-seen] starts a page's bar animations (impossible-list.css) as soon
  // as any of it scrolls in, so they grow while you watch rather than offscreen.
  pageObserver?.disconnect();
  if (!('IntersectionObserver' in window)) {
    pageEls.forEach((p) => p.setAttribute('data-seen', ''));
    return;
  }
  pageObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.setAttribute('data-seen', '');
      }
    },
    { root: pages, threshold: 0.01 },
  );
  pageEls.forEach((p) => pageObserver?.observe(p));
}

function formatSpan(days: number): string {
  if (days < 60) return `${days} day${days === 1 ? '' : 's'}`;
  if (days < 730) return `${Math.round(days / 30.4)} months`;
  return `${Math.round(days / 365)} years`;
}

function wireFinishLine(slot: HTMLElement): void {
  const page = slot.querySelector<HTMLElement>('[data-finish-line]');
  const leftHours = Number(page?.dataset.leftHours) || 0;
  if (!page || leftHours <= 0) return;
  const dateEl = page.querySelector<HTMLElement>('[data-finish-date]');
  const spanEl = page.querySelector<HTMLElement>('[data-finish-span]');
  const gridEl = page.querySelector<HTMLElement>('[data-finish-grid]');
  const paceButtons = Array.from(page.querySelectorAll<HTMLButtonElement>('[data-finish-pace]'));

  const render = (hoursPerDay: number): void => {
    const days = Math.ceil(leftHours / hoursPerDay);
    const today = new Date();
    const finish = new Date(today.getTime() + days * DAY_MS);
    const paceLabel = hoursPerDay === 0.5 ? 'half an hour' : hoursPerDay === 1 ? 'an hour' : `${hoursPerDay} hours`;
    if (dateEl) dateEl.textContent = finish.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    if (spanEl) spanEl.textContent = `About ${formatSpan(days)} at ${paceLabel} a day.`;
    if (gridEl) gridEl.replaceChildren(buildFinishGrid(today, finish));
    for (const btn of paceButtons) btn.setAttribute('aria-pressed', String(Number(btn.dataset.finishPace) === hoursPerDay));
  };

  for (const btn of paceButtons) {
    btn.addEventListener('click', () => render(Number(btn.dataset.finishPace) || 1));
  }
  const pressed = paceButtons.find((b) => b.getAttribute('aria-pressed') === 'true');
  render(Number(pressed?.dataset.finishPace) || 1);
}

// Rows of twelve months from this January, filled from this month to the
// finish month. Past YEAR_ROWS_MAX years the last row says how many more.
function buildFinishGrid(today: Date, finish: Date): HTMLElement {
  const grid = document.createElement('div');
  grid.className = 'finish-grid';
  const startYear = today.getFullYear();
  const nowIndex = today.getMonth();
  const endIndex = (finish.getFullYear() - startYear) * MONTHS + finish.getMonth();
  const yearsNeeded = finish.getFullYear() - startYear + 1;
  const rows = Math.min(yearsNeeded, YEAR_ROWS_MAX);

  for (let row = 0; row < rows; row++) {
    const year = document.createElement('span');
    year.className = 'finish-grid__year';
    year.textContent = `’${String(startYear + row).slice(-2)}`;
    grid.append(year);
    for (let month = 0; month < MONTHS; month++) {
      const index = row * MONTHS + month;
      const cell = document.createElement('span');
      cell.className = 'finish-grid__cell';
      if (index < nowIndex) cell.dataset.state = 'past';
      else if (index === endIndex) cell.dataset.state = 'end';
      else if (index < endIndex) cell.dataset.state = 'busy';
      grid.append(cell);
    }
  }
  if (yearsNeeded > YEAR_ROWS_MAX) {
    const more = document.createElement('span');
    more.className = 'finish-grid__year';
    more.style.gridColumn = '1 / -1';
    const extraYears = yearsNeeded - YEAR_ROWS_MAX;
    more.textContent = `+ ${extraYears} more year${extraYears === 1 ? '' : 's'}`;
    grid.append(more);
  }
  return grid;
}
