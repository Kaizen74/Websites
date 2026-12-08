import { useState } from 'react';
import type { CSSProperties } from 'react';
import { chartWorkCopy } from '../data/home';
import type { LadderRung } from '../data/home';
import { aiLevels } from '../data/aiNative';

const MICRO: CSSProperties = {
  fontSize: 11.5,
  letterSpacing: '.14em',
  fontWeight: 600,
  textTransform: 'uppercase',
};

/** The playbook's own ladder bar for a rung, at a third of its width */
function RungTag({ rung }: { rung: LadderRung }) {
  const level = aiLevels.find((l) => l.name === rung)!;
  return (
    <span className="inline-flex items-center gap-2" data-rung={rung}>
      <span
        aria-hidden="true"
        style={{ display: 'inline-block', width: Math.round(level.ruleWidth / 3) + 4, height: 3, background: level.ruleColor }}
      />
      <span className="text-[var(--color-ink)]" style={MICRO}>
        {rung}
      </span>
    </span>
  );
}

/**
 * One side of the comparison. Both sides share the same layout, so the boxes
 * line up exactly and only the work underneath appears to change.
 */
function Side({ mode }: { mode: 'chart' | 'work' }) {
  const chart = mode === 'chart';
  return (
    <div className="p-6 sm:p-8" style={{ background: 'var(--color-bg-white)' }}>
      <p
        className={chart ? 'text-left' : 'text-right'}
        style={{ ...MICRO, color: chart ? 'var(--color-faint)' : 'var(--color-primary)' }}
      >
        {chart ? chartWorkCopy.chartLabel : chartWorkCopy.workLabel}
      </p>

      {/* The head of the team, then a hairline down to the three roles */}
      <div className="flex flex-col items-center mt-4">
        <span
          className="font-display font-bold text-[var(--color-ink)] text-center px-4 py-2.5"
          style={{ fontSize: 16, border: '1px solid var(--color-hairline)', background: 'var(--color-paper)', borderRadius: 2 }}
        >
          {chartWorkCopy.head}
        </span>
        <span aria-hidden="true" style={{ width: 1, height: 18, background: 'var(--color-hairline)' }} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 sm:pt-[18px] sm:border-t border-[var(--color-hairline)]">
        {chartWorkCopy.roles.map((r) => (
          <div key={r.role} className="flex flex-col">
            <span
              className="font-display font-bold text-[var(--color-ink)] text-center px-3 py-2"
              style={{ fontSize: 15, border: '1px solid var(--color-hairline)', background: 'var(--color-paper)', borderRadius: 2 }}
            >
              {r.role}
            </span>
            <ul className="list-none p-0 m-0 mt-3">
              {r.tasks.map((t) => (
                <li key={t.task} className="py-2.5" style={{ borderBottom: '1px solid var(--color-hairline)' }}>
                  <span
                    className="block"
                    style={{
                      fontSize: 14,
                      lineHeight: 1.45,
                      color: chart ? 'var(--color-secondary)' : 'var(--color-ink)',
                    }}
                  >
                    {t.task}
                  </span>
                  {/* On a phone the chart's tag sits left and the work's tag right,
                      so with the line in the middle each row shows both states */}
                  <span className={`flex mt-1 ${chart ? 'justify-start' : 'justify-end sm:justify-start'}`} style={{ minHeight: 18 }}>
                    {chart ? (
                      <span className="text-[var(--color-faint)]" style={MICRO}>
                        {chartWorkCopy.chartTag}
                      </span>
                    ) : (
                      <RungTag rung={t.rung} />
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * The chart versus the work: drag the line to compare a fictional team's org
 * chart with the same team's work broken into tasks on the AI ladder. It acts
 * out "AI redesigns the work, not the chart".
 *
 * All text is in the HTML (crawlers and answer engines read it). The chart
 * side repeats the work side's layout for the visual comparison, so it is
 * hidden from screen readers rather than read twice. The control is a native
 * range input: keyboard and touch work, and vertical page scrolling passes
 * through it. Its starting position is fixed, so the prerender and the
 * browser render the same markup.
 */
export function ChartVsWork() {
  const [pos, setPos] = useState(50);

  return (
    <figure className="card mt-10 m-0 overflow-hidden" style={{ padding: 0, borderRadius: 2 }} data-testid="chart-vs-work">
      <div className="relative select-none">
        {/* Both sides share one grid cell: same size, no layout shift */}
        <div className="grid" style={{ gridTemplateAreas: '"stack"' }}>
          <div style={{ gridArea: 'stack' }} data-side="work">
            <Side mode="work" />
          </div>
          <div
            style={{ gridArea: 'stack', clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            aria-hidden="true"
            data-side="chart"
          >
            <Side mode="chart" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={chartWorkCopy.sliderLabel}
          aria-valuetext={`${pos}% org chart, ${100 - pos}% work`}
          className="cvw-control absolute inset-0 w-full h-full opacity-0 cursor-ew-resize m-0"
          style={{ touchAction: 'pan-y' }}
          data-testid="chart-vs-work-control"
        />

        {/* The line and its grip (decorative: the input is the control) */}
        <div
          aria-hidden="true"
          className="cvw-line absolute top-0 bottom-0 pointer-events-none"
          style={{ left: `${pos}%`, width: 1, background: 'var(--color-primary)' }}
          data-testid="chart-vs-work-line"
        >
          <span
            className="cvw-grip absolute flex items-center justify-center rounded-full bg-white text-[var(--color-primary)]"
            style={{
              width: 36,
              height: 36,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              border: '1px solid var(--color-primary)',
              fontSize: 15,
              lineHeight: 1,
            }}
          >
            ‹ ›
          </span>
        </div>
      </div>
      <figcaption
        className="px-6 sm:px-8 py-4 text-[var(--color-secondary)]"
        style={{ fontSize: 14, lineHeight: 1.55, borderTop: '1px solid var(--color-hairline)', textWrap: 'pretty' }}
      >
        {chartWorkCopy.caption}
      </figcaption>
    </figure>
  );
}

export default ChartVsWork;
