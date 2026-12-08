import { readFileSync } from 'fs';
import { join } from 'path';
import { render } from '@testing-library/react';
import App from '../App';
import { setupReveal, revealTargets } from '../utils/reveal';

/**
 * Quiet reveals and the reading line. jsdom has no IntersectionObserver and no
 * layout, so these tests supply both: a fake observer the test can trigger,
 * and element positions read from a data attribute.
 */
type Callback = (entries: { isIntersecting: boolean; target: Element }[]) => void;

function fakeWindow(opts: { reduce?: boolean; noObserver?: boolean } = {}) {
  // Which observer watches which element, so each reveal goes to the right one
  const observed = new Map<Element, Callback>();
  const options: Record<string, unknown>[] = [];
  class FakeObserver {
    cb: Callback;
    constructor(cb: Callback, opts: Record<string, unknown> = {}) {
      this.cb = cb;
      options.push(opts);
    }
    observe(el: Element) {
      observed.set(el, this.cb);
    }
    unobserve(el: Element) {
      observed.delete(el);
    }
    disconnect() {
      [...observed].forEach(([el, cb]) => cb === this.cb && observed.delete(el));
    }
  }
  const win = {
    innerHeight: 800,
    matchMedia: (q: string) => ({ matches: !!opts.reduce && q.includes('reduce') }),
    IntersectionObserver: opts.noObserver ? undefined : FakeObserver,
  } as unknown as Window & typeof globalThis;
  return {
    win,
    observed,
    options,
    reveal: (el: Element) => observed.get(el)?.([{ isIntersecting: true, target: el }]),
  };
}

/** Lay out every target at its data-top position (jsdom has no layout) */
function placeAt(container: HTMLElement) {
  container.querySelectorAll<HTMLElement>('[data-top]').forEach((el) => {
    el.getBoundingClientRect = () => ({ top: Number(el.dataset.top) }) as DOMRect;
  });
}

function page() {
  const { container } = render(
    <main>
      <section>
        <div data-top="100" id="above">
          <p>eyebrow</p>
          <h2>On screen at load</h2>
        </div>
      </section>
      <section>
        <div data-top="1200" id="below">
          <h2>Below the fold</h2>
        </div>
        <ol className="grid">
          <li data-top="1400">one</li>
          <li data-top="1400">two</li>
          <li data-top="1400">three</li>
          <li data-top="1400">four</li>
          <li data-top="1400">five</li>
          <li data-top="1400">six</li>
        </ol>
      </section>
    </main>
  );
  placeAt(container);
  return container;
}

describe('Quiet reveals', () => {
  test('targets each section heading block and every grid card', () => {
    const c = page();
    const targets = revealTargets(c);
    expect(targets.map((t) => t.id || t.textContent)).toEqual([
      'above', 'below', 'one', 'two', 'three', 'four', 'five', 'six',
    ]);
  });

  test('only what is below the fold waits; what is on screen is never touched', () => {
    const c = page();
    const { win, observed } = fakeWindow();
    setupReveal(c, { win });
    expect(c.querySelector('#above')!.classList.contains('reveal-pending')).toBe(false);
    expect(c.querySelector('#below')!.classList.contains('reveal-pending')).toBe(true);
    expect(c.querySelectorAll('li.reveal-pending')).toHaveLength(6);
    expect(observed.size).toBe(7);
  });

  test('hairline-grid cells are marked so their contents fade, not the cell', () => {
    const c = page();
    const { win } = fakeWindow();
    setupReveal(c, { win });
    c.querySelectorAll('li').forEach((li) => expect(li.classList.contains('reveal-cell')).toBe(true));
    expect(c.querySelector('#below')!.classList.contains('reveal-cell')).toBe(false);
  });

  test('a card reveals once, when it scrolls into view, and is then forgotten', () => {
    const c = page();
    const { win, observed, reveal } = fakeWindow();
    setupReveal(c, { win });
    const first = c.querySelector('li')!;
    reveal(first);
    expect(first.classList.contains('reveal-pending')).toBe(false);
    expect(first.classList.contains('reveal-in')).toBe(true);
    expect(observed.has(first)).toBe(false);
  });

  test('cards in a grid arrive in order, with the wait capped', () => {
    const c = page();
    const { win } = fakeWindow();
    setupReveal(c, { win });
    const delays = Array.from(c.querySelectorAll<HTMLElement>('li')).map((li) =>
      li.style.getPropertyValue('--reveal-delay')
    );
    expect(delays).toEqual(['0ms', '70ms', '140ms', '210ms', '280ms', '280ms']);
    // heading blocks do not wait
    expect((c.querySelector('#below') as HTMLElement).style.getPropertyValue('--reveal-delay')).toBe('0ms');
  });

  test('nothing is hidden when the visitor asks for reduced motion', () => {
    const c = page();
    const { win, observed } = fakeWindow({ reduce: true });
    setupReveal(c, { win });
    expect(c.querySelectorAll('.reveal-pending')).toHaveLength(0);
    expect(observed.size).toBe(0);
  });

  test('nothing is hidden in a browser without IntersectionObserver', () => {
    const c = page();
    const { win } = fakeWindow({ noObserver: true });
    setupReveal(c, { win });
    expect(c.querySelectorAll('.reveal-pending')).toHaveLength(0);
  });

  test('cleanup never leaves anything hidden', () => {
    const c = page();
    const { win } = fakeWindow();
    const cleanup = setupReveal(c, { win });
    cleanup();
    expect(c.querySelectorAll('.reveal-pending')).toHaveLength(0);
  });

  test('the real app hides nothing where the browser cannot observe (as in the prerender)', () => {
    // jsdom has no IntersectionObserver, like the Node prerender has no DOM:
    // either way every word stays visible.
    render(<App page="playbook" />);
    expect(document.querySelectorAll('.reveal-pending')).toHaveLength(0);
  });

  test('styles: hidden state is opacity and transform only, undone for reduced motion and print', () => {
    const css = readFileSync(join(__dirname, '..', 'index.css'), 'utf8');
    const pending = css.match(/\.reveal-pending \{([^}]*)\}/)![1];
    expect(pending.replace(/\s+/g, ' ').trim()).toBe('opacity: 0; transform: translateY(10px);');
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toMatch(/\.reveal-pending, \.reveal-cell\.reveal-pending > \* \{ opacity: 1; transform: none; \}/);
    const print = css.slice(css.indexOf('@media print'));
    expect(print).toMatch(/\.reveal-pending, \.reveal-cell\.reveal-pending > \* \{ opacity: 1 !important; transform: none !important; \}/);
    // a hairline-grid cell never fades itself, so its grid never shows as a block
    expect(css).toMatch(/\.reveal-cell\.reveal-pending \{ opacity: 1; transform: none; \}/);
  });
});

describe('Reading line', () => {
  test('shows on the playbook page only, empty until the visitor scrolls', () => {
    render(<App page="playbook" />);
    const line = document.querySelector('[data-testid="reading-progress"]')!;
    expect(line).not.toBeNull();
    expect(line.getAttribute('aria-hidden')).toBe('true');
    expect((line.firstElementChild as HTMLElement).style.transform).toBe('scaleX(0)');
  });

  test('is absent from the home page', () => {
    render(<App />);
    expect(document.querySelector('[data-testid="reading-progress"]')).toBeNull();
  });
});

describe('Framework assembly', () => {
  function diagramPage(top: number) {
    const { container } = render(
      <main>
        <section>
          <div data-assemble="" data-top={String(top)} id="diagram">
            <div data-piece="quadrant" />
            <div data-piece="core" />
          </div>
        </section>
      </main>
    );
    placeAt(container);
    return container;
  }

  test('a diagram below the fold starts apart, and settles when well into view', () => {
    const c = diagramPage(1600);
    const { win, reveal, options } = fakeWindow();
    setupReveal(c, { win });
    const d = c.querySelector('#diagram')!;
    expect(d.classList.contains('assemble-pending')).toBe(true);
    // waits until almost half of it is visible, so the reader sees it apart first
    expect(options).toContainEqual({ threshold: 0.45 });
    reveal(d);
    expect(d.classList.contains('assemble-pending')).toBe(false);
    expect(d.classList.contains('assemble-in')).toBe(true);
  });

  test('a diagram already on screen (a deep link) is shown whole', () => {
    const c = diagramPage(200);
    const { win } = fakeWindow();
    setupReveal(c, { win });
    expect(c.querySelector('#diagram')!.classList.contains('assemble-pending')).toBe(false);
  });

  test('reduced motion shows it whole', () => {
    const c = diagramPage(1600);
    const { win } = fakeWindow({ reduce: true });
    setupReveal(c, { win });
    expect(c.querySelector('#diagram')!.classList.contains('assemble-pending')).toBe(false);
  });

  test('cleanup never leaves it apart', () => {
    const c = diagramPage(1600);
    const { win } = fakeWindow();
    setupReveal(c, { win })();
    expect(c.querySelector('#diagram')!.classList.contains('assemble-pending')).toBe(false);
  });

  test('only the playbook diagram opts in; the results view stays still', () => {
    render(<App page="playbook" />);
    const diagram = document.querySelector('#framework [data-testid="framework-diagram"]')!;
    expect(diagram.hasAttribute('data-assemble')).toBe(true);
    expect(diagram.querySelectorAll('[data-piece="quadrant"]')).toHaveLength(4);
    ['core', 'ring', 'label'].forEach((p) => expect(diagram.querySelector(`[data-piece="${p}"]`)).not.toBeNull());
    const results = readFileSync(join(__dirname, '..', 'components', 'ResultsDashboard.tsx'), 'utf8');
    expect(results).toMatch(/<FrameworkDiagram scores=\{dimensionScores\} \/>/);
  });

  test('styles move pieces with translate/scale only, undone for reduced motion and print', () => {
    const css = readFileSync(join(__dirname, '..', 'index.css'), 'utf8');
    const rules = css.match(/\[data-assemble\]\.assemble-pending \[data-piece="[a-z]+"\] \{[^}]*\}/g)!;
    expect(rules).toHaveLength(4);
    rules.forEach((r) => expect(r).not.toMatch(/\btransform:/));
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toMatch(/\[data-assemble\]\.assemble-pending \[data-piece\] \{ translate: none; scale: none; opacity: 1; \}/);
    const print = css.slice(css.indexOf('@media print'));
    expect(print).toMatch(/\[data-assemble\]\.assemble-pending \[data-piece\] \{ translate: none !important;/);
  });
});
