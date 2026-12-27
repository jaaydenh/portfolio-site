import {
  MAX_RADIUS,
  getRadius,
  getRanges,
  getScale,
  getShade,
  type Scale,
} from '../lib/contribution-scale';
import { getContributions } from '../lib/github';
import ContributionGraph from './contribution-graph';

const MOBILE_WEEKS = 26;

function Key({ scale }: { scale: Scale }) {
  const items = [
    { label: '0', count: 0 },
    ...getRanges(scale).map(({ from, to }) => ({
      label: from === to ? `${from}` : `${from}–${to}`,
      count: to,
    })),
  ];

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
      <span id="contributions-key">Contributions per day</span>
      <ul
        className="flex flex-wrap gap-x-4 gap-y-2"
        aria-labelledby="contributions-key"
      >
        {items.map(({ label, count }) => (
          <li key={label} className="flex items-center gap-1.5">
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
              <circle cx={6} cy={6} r={MAX_RADIUS} className="fill-slate-800" />
              {count > 0 && (
                <circle
                  cx={6}
                  cy={6}
                  r={getRadius(count, scale)}
                  fill={getShade(count, scale)}
                />
              )}
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </div>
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
      <ContributionGraph
        weeks={weeks}
        scale={scale}
        label={`${total} GitHub contributions, by day, over the last year`}
        className="hidden sm:block"
      />
      <ContributionGraph
        weeks={weeks.slice(-MOBILE_WEEKS)}
        scale={scale}
        label="GitHub contributions, by day, over the last six months"
        className="sm:hidden"
      />
      <Key scale={scale} />
      <p className="mt-2 text-xs">
        Bigger dots mean more contributions. Each color covers about a quarter
        of my active days.
        <span className="sm:hidden"> Showing the last six months.</span>
      </p>
    </section>
  );
}
