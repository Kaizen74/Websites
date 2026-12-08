import { useEffect, useRef } from 'react';

/**
 * A thin red line under the fixed header that fills as the visitor reads the
 * playbook page. It follows the scroll position directly, so it is state, not
 * an animation, and needs no reduced-motion exception.
 *
 * Server-rendered empty (scaleX(0)) and updated only in the browser, so the
 * prerendered markup never depends on where anyone has scrolled.
 */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = bar.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 z-[60] pointer-events-none no-print"
      style={{ top: 63, height: 3 }}
      data-testid="reading-progress"
    >
      <div
        ref={bar}
        style={{
          height: '100%',
          background: 'var(--color-primary)',
          transform: 'scaleX(0)',
          transformOrigin: 'left center',
        }}
      />
    </div>
  );
}

export default ReadingProgress;
