/**
 * Quiet reveals: section headings and cards fade in with a small rise the
 * first time they scroll into view, then stay put.
 *
 * Safe by construction:
 *  - It only ever runs in the browser, after mount. The prerendered HTML is
 *    untouched, so crawlers, answer engines and visitors without JavaScript
 *    always get every word, fully visible.
 *  - Anything already on screen (or above it) when it runs is left alone, so
 *    nothing the visitor is looking at flickers.
 *  - It does nothing when the visitor asks for reduced motion, or when the
 *    browser has no IntersectionObserver.
 *  - Opacity and transform only: no layout shift, and section positions (deep
 *    links, the fixed-header offset) never move.
 */

/**
 * Cells of the hairline grids. Their grid's background is the hairline colour
 * showing through 1px gaps, so a cell is never faded itself (the grid would
 * flash as a solid block): its contents fade instead, inside the white cell.
 */
export const REVEAL_CELLS = ['main section ol.grid > li', 'main section ul.grid > li', 'main section dl.grid > div'].join(', ');

/** Grid cards and accordion cards, revealed one by one with a short stagger */
export const REVEAL_CARDS = [
  REVEAL_CELLS,
  'main section .card',
  'main [data-testid="activator-card"]',
].join(', ');

/** Delay between cards in the same grid, and the most any card waits */
const STAGGER_MS = 70;
const MAX_DELAY_MS = 280;

export interface RevealOptions {
  /** Defaults to the real window; injectable for tests */
  win?: Window & typeof globalThis;
}

/** Every element that should reveal: each h2's header block, then the cards */
export function revealTargets(root: ParentNode): HTMLElement[] {
  const headers = Array.from(root.querySelectorAll<HTMLElement>('main section h2'))
    .map((h) => h.parentElement)
    .filter((el): el is HTMLElement => !!el && el.tagName !== 'SECTION');
  const cards = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_CARDS));
  return [...new Set([...headers, ...cards])];
}

/** Sets up the reveals and returns a cleanup function */
export function setupReveal(root: ParentNode = document, opts: RevealOptions = {}): () => void {
  const win = opts.win ?? window;
  const reduce = win.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  if (reduce || typeof win.IntersectionObserver !== 'function') return () => {};

  const fold = win.innerHeight;
  const pending = revealTargets(root).filter((el) => el.getBoundingClientRect().top >= fold);
  const assemblies = assembleTargets(root).filter((el) => el.getBoundingClientRect().top >= fold);
  if (pending.length === 0 && assemblies.length === 0) return () => {};

  // Stagger siblings within the same grid so a row of cards arrives in order
  pending.forEach((el) => {
    const parent = el.parentElement;
    const index = parent ? Array.from(parent.children).indexOf(el) : 0;
    const isCard = el.matches(REVEAL_CARDS);
    el.style.setProperty('--reveal-delay', `${isCard ? Math.min(index * STAGGER_MS, MAX_DELAY_MS) : 0}ms`);
    if (el.matches(REVEAL_CELLS)) el.classList.add('reveal-cell');
    el.classList.add('reveal-pending');
  });

  const observer = new win.IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('reveal-in');
        el.classList.remove('reveal-pending');
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );
  pending.forEach((el) => observer.observe(el));

  // The framework diagram waits until it is well into view, so the reader
  // sees the four domains apart before they settle into one system.
  assemblies.forEach((el) => el.classList.add('assemble-pending'));
  const assembler = assemblies.length === 0 ? null : new win.IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('assemble-in');
        el.classList.remove('assemble-pending');
        assembler?.unobserve(el);
      });
    },
    { threshold: 0.45 }
  );
  assemblies.forEach((el) => assembler?.observe(el));

  return () => {
    observer.disconnect();
    assembler?.disconnect();
    // Never leave anything hidden or apart
    pending.forEach((el) => el.classList.remove('reveal-pending'));
    assemblies.forEach((el) => el.classList.remove('assemble-pending'));
  };
}

/** Diagrams that assemble on first view (opted in with data-assemble) */
export function assembleTargets(root: ParentNode): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>('main section [data-assemble]'));
}
