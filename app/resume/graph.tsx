'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import type { Calendar } from './calendar';

import {
  calendarLayout,
  cell,
  emptyDay,
  maxRadius,
  shades,
} from './calendar-layout';

export default function Graph({ calendar }: { calendar: Calendar }) {
  const [selection, select] = useState<number | null>(null);
  const { counts } = calendar;
  const { dots, date, labels, total, weeks, last } = useMemo(
    () => calendarLayout(calendar),
    [calendar],
  );
  const summary = (index: number) =>
    date(index) +
    ' · ' +
    counts[index] +
    ' contribution' +
    (counts[index] === 1 ? '' : 's');
  const current = selection ?? last;
  return (
    <section
      id="contributions"
      className="activity"
      aria-label="GitHub contributions"
    >
      <div className="activity-top">
        <h2>
          <strong>{total.toLocaleString('en-US')}</strong> GitHub contributions
        </h2>
        <a href="https://github.com/jaaydenh">
          View on GitHub <ArrowUpRightIcon />
        </a>
      </div>
      <p id="graph-guide">
        Larger circles mean more contributions. Darker greens mark days that
        rank higher among my active days.
      </p>
      {/* Start at the latest week on narrow screens, keeping the entire year reachable. */}
      <div className="calendar-window" dir="rtl">
        <div
          className="heatmap"
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label="Contributions by date. Arrow keys move by day or week."
          aria-describedby="graph-guide"
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={current}
          aria-valuetext={summary(current)}
          onKeyDown={(e) => {
            const next = {
              ArrowLeft: current - 7,
              ArrowRight: current + 7,
              ArrowUp: current - 1,
              ArrowDown: current + 1,
              Home: 0,
              End: last,
            }[e.key];
            if (next !== undefined) {
              e.preventDefault();
              const index = Math.min(last, Math.max(0, next));
              select(index);
              e.currentTarget.querySelectorAll('g')[index]?.scrollIntoView({
                block: 'nearest',
                inline: 'nearest',
                behavior: 'instant',
              });
            }
          }}
          onFocus={() => select(current)}
          onBlur={() => select(null)}
          onPointerLeave={(e) => {
            if (
              e.pointerType === 'mouse' &&
              document.activeElement !== e.currentTarget
            )
              select(null);
          }}
        >
          <div className="months" aria-hidden="true">
            {labels.map(({ name, week }) => (
              <span key={week} style={{ left: (week / weeks) * 100 + '%' }}>
                {name}
              </span>
            ))}
          </div>
          <svg viewBox={`0 0 ${weeks * cell} ${7 * cell}`} aria-hidden="true">
            {dots.map(({ radius, fill }, i) => (
              <g
                key={i}
                transform={`translate(${(Math.floor(i / 7) + 0.5) * cell} ${
                  ((i % 7) + 0.5) * cell
                })`}
                onPointerEnter={() => select(i)}
                onClick={() => select(i)}
              >
                <rect
                  x="-6"
                  y="-6"
                  width={cell}
                  height={cell}
                  fill="transparent"
                />
                <circle r={maxRadius} fill={emptyDay} />
                {radius > 0 && <circle r={radius} fill={fill} />}
                {selection === i && (
                  <circle
                    r={maxRadius}
                    stroke="var(--ruby)"
                    strokeWidth=".85"
                    fill="none"
                  />
                )}
              </g>
            ))}
          </svg>
        </div>
      </div>
      <div className="activity-foot">
        <span>
          {selection === null ? date(0) + ' – ' + date(last) : summary(current)}
        </span>
        <div aria-hidden="true">
          Less
          <svg viewBox="0 0 60 12">
            {[0, 1.5, 2.5, 3.9, 5.5].map((radius, i) => (
              <g key={radius} transform={`translate(${(i + 0.5) * cell} 6)`}>
                <circle r={maxRadius} fill={emptyDay} />
                {radius > 0 && <circle r={radius} fill={shades[i - 1]} />}
              </g>
            ))}
          </svg>
          More
        </div>
      </div>
    </section>
  );
}
