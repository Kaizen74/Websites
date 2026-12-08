import type { CSSProperties } from 'react';
import type { Quadrant, FrameworkDiagramProps } from '../types';
import { QUADRANT_LABELS } from '../constants';
import { getScoreColor } from '../utils/scoring';

// Configurable outer ring label
const OUTER_RING_LABEL = 'Culture values';

interface QuadrantSpec {
  id: Quadrant;
  lines: [string, string];
  /** border-radius that rounds the OUTER corner into a quarter disc */
  radius: string;
  /** center point of the label, in the fat readable band of the pie slice */
  labelCenter: { left: string; top: string };
  color: string;
  /** Direction the slice starts from when the diagram assembles (-1 or 1) */
  out: { dx: number; dy: number };
  /** Order in which the slices settle, in ms */
  delay: number;
}

// Each quarter-disc fans out from the diagram center; the readable band is
// the outer-middle of the slice. Labels are centered there (translate -50%)
// so they clear both the Leadership circle and the rounded outer corner.
const quadrantSpecs: QuadrantSpec[] = [
  {
    id: 'structure',
    lines: ['Structure &', 'Accountabilities'],
    radius: '100% 0 0 0',
    labelCenter: { left: '49%', top: '43%' },
    color: 'var(--quad-structure)',
    out: { dx: -1, dy: -1 },
    delay: 0,
  },
  {
    id: 'people',
    lines: ['People &', 'Skills'],
    radius: '0 100% 0 0',
    labelCenter: { left: '51%', top: '43%' },
    color: 'var(--quad-people)',
    out: { dx: 1, dy: -1 },
    delay: 70,
  },
  {
    id: 'mindset',
    lines: ['Mindset &', 'Behaviours'],
    radius: '0 0 0 100%',
    labelCenter: { left: '49%', top: '57%' },
    color: 'var(--quad-mindset)',
    out: { dx: -1, dy: 1 },
    delay: 210,
  },
  {
    id: 'process',
    lines: ['Process &', 'Systems'],
    radius: '0 0 100% 0',
    labelCenter: { left: '51%', top: '57%' },
    color: 'var(--quad-process)',
    out: { dx: 1, dy: 1 },
    delay: 140,
  },
];

const scoreTextClass = { green: 'score-green', amber: 'score-amber', red: 'score-red' };

/** Custom properties the assembly styles read (see .assemble-* in index.css) */
const pieceVars = (vars: Record<string, string | number>) => vars as CSSProperties;

export function FrameworkDiagram({
  scores,
  onQuadrantClick,
  activeQuadrant,
  assemble = false,
}: FrameworkDiagramProps) {
  const handleQuadrantClick = (quadrant: Quadrant) => {
    onQuadrantClick?.(quadrant);
  };

  const leadershipScore = scores?.leadership;

  return (
    <div
      className="relative w-full max-w-md mx-auto pt-8"
      data-testid="framework-diagram"
      data-assemble={assemble ? '' : undefined}
    >
      <div className="relative" style={{ aspectRatio: '1 / 1' }}>
        {/* Thin hairline outer ring */}
        <div
          aria-hidden="true"
          data-piece="ring"
          className="absolute rounded-full pointer-events-none"
          style={{ inset: -16, border: '1px solid var(--color-hairline)', ...pieceVars({ '--piece-delay': '520ms' }) }}
        />

        {/* Ink pill label */}
        <div
          data-piece="label"
          className="absolute left-1/2 z-10"
          style={{ top: -30, transform: 'translateX(-50%)', ...pieceVars({ '--piece-delay': '600ms' }) }}
        >
          <span
            className="uppercase font-semibold px-4 py-1.5 rounded-full whitespace-nowrap"
            style={{
              background: 'var(--color-ink)',
              color: '#fff',
              fontSize: 11,
              letterSpacing: '.14em',
            }}
          >
            {OUTER_RING_LABEL}
          </span>
        </div>

        {/* Quarter-disc quadrants, 4px paper gaps */}
        <div className="grid grid-cols-2 grid-rows-2 gap-1 w-full h-full">
          {quadrantSpecs.map((spec) => {
            const score = scores?.[spec.id];
            const isActive = activeQuadrant === spec.id;

            return (
              <div
                key={spec.id}
                data-testid={`quadrant-${spec.id}`}
                data-piece="quadrant"
                role="button"
                tabIndex={0}
                aria-label={`${QUADRANT_LABELS[spec.id]}${
                  score !== undefined ? ` - Score: ${score}%` : ''
                }`}
                onClick={() => handleQuadrantClick(spec.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleQuadrantClick(spec.id);
                  }
                }}
                className="relative cursor-pointer transition-[filter] duration-150 hover:brightness-[1.07]"
                style={{
                  background: spec.color,
                  borderRadius: spec.radius,
                  boxShadow: isActive
                    ? 'inset 0 0 0 3px rgba(255,255,255,.55)'
                    : undefined,
                  ...pieceVars({ '--dx': spec.out.dx, '--dy': spec.out.dy, '--piece-delay': `${spec.delay}ms` }),
                }}
              >
                <div
                  className="absolute pointer-events-none text-center"
                  style={{
                    left: spec.labelCenter.left,
                    top: spec.labelCenter.top,
                    transform: 'translate(-50%, -50%)',
                    // Centred on its own width, so the longest word never
                    // spills past the slice's curved edge on a phone
                    width: 'max-content',
                  }}
                >
                  <span
                    className="block text-white font-semibold"
                    style={{ fontSize: 'clamp(11.5px, 3.1vw, 12.5px)', lineHeight: 1.3, textShadow: '0 1px 2px rgba(0,0,0,.22)' }}
                  >
                    {spec.lines[0]}
                    <br />
                    {spec.lines[1]}
                  </span>
                  {score !== undefined && (
                    <span
                      className={`inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-white text-xs font-bold ${
                        scoreTextClass[getScoreColor(score)]
                      }`}
                    >
                      {score}%
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Leadership circle */}
        <div
          data-piece="core"
          className="absolute left-1/2 top-1/2 flex flex-col items-center justify-center rounded-full bg-white"
          style={{
            width: '37%',
            height: '37%',
            transform: 'translate(-50%, -50%)',
            border: '1px solid var(--color-hairline)',
            ...pieceVars({ '--piece-delay': '380ms' }),
          }}
        >
          <span className="font-display font-bold text-[var(--color-ink)]" style={{ fontSize: 17 }}>
            Leadership
          </span>
          {leadershipScore !== undefined && (
            <span
              className={`text-sm font-bold mt-0.5 ${scoreTextClass[getScoreColor(leadershipScore)]}`}
            >
              {leadershipScore}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default FrameworkDiagram;
