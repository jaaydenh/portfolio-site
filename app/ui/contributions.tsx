import {
  getContributions,
  type ContributionCalendar,
  type ContributionDay,
} from '../lib/github';

const CELL = 12;
const LABEL_HEIGHT = 18;
const MAX_RADIUS = 5.5;
const MIN_RADIUS = 1.5;
const MOBILE_WEEKS = 26;
const SHADES = ['#15803d', '#16a34a', '#4ade80', '#bbf7d0'];

type Weeks = ContributionCalendar['weeks'];

interface Scale {
  max: number;
  /** Counts at the 25th, 50th and 75th percentile of active days. */
  quartiles: number[];
}

function getScale(weeks: Weeks): Scale {
  const counts = weeks
    .flatMap((week) => week.contributionDays)
    .map((day) => day.contributionCount)
    .filter((count) => count > 0)
    .sort((a, b) => a - b);

  return {
    max: counts[counts.length - 1] ?? 1,
    quartiles: [0.25, 0.5, 0.75].map(
      (q) => counts[Math.floor(q * counts.length)] ?? 0,
    ),
  };
}

// Area, not radius, is proportional to the count.
function getRadius(count: number, { max }: Scale) {
  return Math.max(MIN_RADIUS, Math.sqrt(count / max) * MAX_RADIUS);
}

function getShade(count: number, { quartiles }: Scale) {
  return SHADES[quartiles.filter((quartile) => count > quartile).length];
}

function formatDate(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    ...options,
    timeZone: 'UTC',
  });
}

function describe({ contributionCount: count, date }: ContributionDay) {
  const day = formatDate(date, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return `${count} contribution${count === 1 ? '' : 's'} on ${day}`;
}

function Graph({
  weeks,
  scale,
  label,
  className,
}: {
  weeks: Weeks;
  scale: Scale;
  label: string;
  className: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${weeks.length * CELL} ${LABEL_HEIGHT + 7 * CELL}`}
      className={className}
      role="img"
      aria-label={label}
    >
      {weeks.map(({ contributionDays }, column) => {
        const x = column * CELL + CELL / 2;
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
              const y = LABEL_HEIGHT + day.weekday * CELL + CELL / 2;
              const count = day.contributionCount;
              return (
                <g key={day.date}>
                  <title>{describe(day)}</title>
                  <circle
                    cx={x}
                    cy={y}
                    r={MAX_RADIUS}
                    className="fill-slate-800"
                  />
                  {count > 0 && (
                    <circle
                      cx={x}
                      cy={y}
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
  );
}

export default async function Contributions() {
  const calendar = await getContributions();
  if (!calendar) return null;

  const { weeks, totalContributions } = calendar;
  const scale = getScale(weeks);
  const total = totalContributions.toLocaleString('en-US');

  return (
    <section className="mb-12" aria-label="GitHub contributions">
      <h2 className="my-8 text-sm font-bold uppercase tracking-widest text-slate-100">
        Contributions
      </h2>
      <p className="mb-5">{total} GitHub contributions in the last year.</p>
      <Graph
        weeks={weeks}
        scale={scale}
        label={`${total} GitHub contributions, by day, over the last year`}
        className="hidden w-full sm:block"
      />
      <Graph
        weeks={weeks.slice(-MOBILE_WEEKS)}
        scale={scale}
        label="GitHub contributions, by day, over the last six months"
        className="w-full sm:hidden"
      />
      <p className="mt-3 text-xs">
        Bigger dots mean more contributions. Brighter dots rank higher among my
        active days.
        <span className="sm:hidden"> Showing the last six months.</span>
      </p>
    </section>
  );
}
