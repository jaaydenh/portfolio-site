'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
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

// How many days each arrow key moves: a column is a week, a row is a day.
const KEY_STEPS: Record<string, number | undefined> = {
  ArrowLeft: -7,
  ArrowRight: 7,
  ArrowUp: -1,
  ArrowDown: 1,
};

const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
});
const dayFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(date: string, format: Intl.DateTimeFormat) {
  return format.format(new Date(`${date}T00:00:00Z`));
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

  // Only one day is in the tab order; the arrow keys move between days.
  const days = weeks.flatMap((week) => week.contributionDays);
  const [focusedDate, setFocusedDate] = useState<string | null>(null);
  const tabStop =
    days.find((day) => day.date === focusedDate) ?? days[days.length - 1];

  function handleKeyDown(event: KeyboardEvent, date: string) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape') {
      setActive(null);
      return;
    }

    const index = days.findIndex((day) => day.date === date);
    const step = KEY_STEPS[event.key];
    let target: ContributionDay | undefined;
    if (event.key === 'Home') target = days[0];
    else if (event.key === 'End') target = days[days.length - 1];
    else if (step) target = days[index + step];
    else return;

    event.preventDefault();
    if (!target) return;
    container.current
      ?.querySelector<SVGGElement>(`[data-date="${target.date}"]`)
      ?.focus();
  }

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
    <div ref={container} className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${HEIGHT}`}
        className="block w-full"
        role="group"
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
                  {formatDate(monthStart.date, monthFormat)}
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
                    data-date={day.date}
                    role="img"
                    aria-label={`${formatCount(count)} on ${formatDate(
                      day.date,
                      dayFormat,
                    )}`}
                    tabIndex={day.date === tabStop.date ? 0 : -1}
                    className="group outline-none"
                    onPointerEnter={() => setActive({ day, column })}
                    onPointerLeave={(event) => {
                      if (event.pointerType === 'mouse') setActive(null);
                    }}
                    onFocus={() => {
                      setFocusedDate(day.date);
                      setActive({ day, column });
                    }}
                    onBlur={() => setActive(null)}
                    onKeyDown={(event) => handleKeyDown(event, day.date)}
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
                          : 'fill-slate-800 group-focus-visible:stroke-slate-100'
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
          aria-hidden="true"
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
          on {formatDate(active.day.date, dayFormat)}
        </div>
      )}
    </div>
  );
}
