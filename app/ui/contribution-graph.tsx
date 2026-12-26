'use client';

import { useEffect, useRef, useState } from 'react';
import {
  MAX_RADIUS,
  getRadius,
  getShade,
  type Scale,
} from '../lib/contribution-scale';
import type { ContributionCalendar, ContributionDay } from '../lib/github';

const CELL = 12;
const LABEL_HEIGHT = 18;
const HEIGHT = LABEL_HEIGHT + 7 * CELL;

function formatDate(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    ...options,
    timeZone: 'UTC',
  });
}

function formatCount(count: number) {
  if (count === 0) return 'No contributions';
  return `${count} contribution${count === 1 ? '' : 's'}`;
}

interface ContributionGraphProps {
  weeks: ContributionCalendar['weeks'];
  scale: Scale;
  label: string;
  className: string;
}

export default function ContributionGraph({
  weeks,
  scale,
  label,
  className,
}: ContributionGraphProps) {
  const container = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<{
    day: ContributionDay;
    column: number;
  } | null>(null);
  const width = weeks.length * CELL;

  // A tapped day has no pointer to leave it, so close it on the next tap away.
  useEffect(() => {
    if (!active) return;
    const close = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [active]);

  // Slide from left- to right-aligned so the tooltip stays inside the graph.
  const position = active ? ((active.column + 0.5) / weeks.length) * 100 : 0;

  return (
    <div
      ref={container}
      className={`relative ${className}`}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setActive(null);
      }}
    >
      <svg
        viewBox={`0 0 ${width} ${HEIGHT}`}
        className="block w-full"
        role="img"
        aria-label={label}
      >
        {weeks.map(({ contributionDays }, column) => {
          // Label the week containing the 1st, unless it would be cut off.
          const monthStart = contributionDays.find((day) =>
            day.date.endsWith('-01'),
          );
          return (
            <g key={contributionDays[0].date}>
              {monthStart && column < weeks.length - 1 && (
                <text
                  x={column * CELL}
                  y={10}
                  fontSize={10}
                  className="fill-slate-400"
                >
                  {formatDate(monthStart.date, { month: 'short' })}
                </text>
              )}
              {contributionDays.map((day) => {
                const x = column * CELL;
                const y = LABEL_HEIGHT + day.weekday * CELL;
                const center = { cx: x + CELL / 2, cy: y + CELL / 2 };
                const count = day.contributionCount;
                return (
                  <g
                    key={day.date}
                    onPointerEnter={() => setActive({ day, column })}
                  >
                    {/* Makes the whole square respond, not just the dot. */}
                    <rect
                      x={x}
                      y={y}
                      width={CELL}
                      height={CELL}
                      fill="transparent"
                    />
                    <circle
                      {...center}
                      r={MAX_RADIUS}
                      className={
                        active?.day.date === day.date
                          ? 'fill-slate-800 stroke-slate-100'
                          : 'fill-slate-800'
                      }
                    />
                    {count > 0 && (
                      <circle
                        {...center}
                        r={getRadius(count, scale)}
                        fill={getShade(count, scale)}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      {active && (
        <div
          className="pointer-events-none absolute z-10 whitespace-nowrap rounded bg-slate-100 px-2 py-1 text-xs text-slate-700 shadow-lg"
          style={{
            left: `${position}%`,
            top: `${
              ((LABEL_HEIGHT + active.day.weekday * CELL) / HEIGHT) * 100
            }%`,
            transform: `translate(-${position}%, calc(-100% - 4px))`,
          }}
        >
          <span className="font-bold text-slate-900">
            {formatCount(active.day.contributionCount)}
          </span>{' '}
          on{' '}
          {formatDate(active.day.date, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </div>
      )}
    </div>
  );
}
