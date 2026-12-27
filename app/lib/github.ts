import { PHASE_PRODUCTION_BUILD } from 'next/constants';

const CONTRIBUTIONS_URL = 'https://github.com/users/jaaydenh/contributions';
const DAY_MS = 24 * 60 * 60 * 1000;

export interface ContributionDay {
  date: string;
  weekday: number;
  contributionCount: number;
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: { contributionDays: ContributionDay[] }[];
}

/**
 * Fetches the last year of contributions, refreshed at most once an hour.
 *
 * If a refresh fails on the live site, this throws, which makes Next.js keep
 * serving the last good page and retry soon after. Builds and local development
 * have no earlier page to keep, so there it returns null to hide the graph.
 *
 * This reads the public profile calendar rather than GitHub's GraphQL API,
 * which returned no private contributions for a token with read:user and
 * read:org. The profile includes them as anonymous daily counts.
 */
export async function getContributions(): Promise<ContributionCalendar | null> {
  try {
    const response = await fetch(CONTRIBUTIONS_URL, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      throw new Error(`GitHub responded with ${response.status}`);
    }
    return parseCalendar(await response.text());
  } catch (error) {
    const isRefresh =
      process.env.NODE_ENV === 'production' &&
      process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD;
    if (isRefresh) throw error;

    console.error('Could not load GitHub contributions:', error);
    return null;
  }
}

function getAttribute(tag: string, name: string) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
}

function toISODate(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}

function parseCount(text: string) {
  if (/^\s*No contributions/.test(text)) return 0;
  const count = text.match(/^\s*([\d,]+)\s+contributions?\b/)?.[1];
  return count ? Number(count.replace(/,/g, '')) : null;
}

/**
 * The page isn't a documented API, so this throws on anything unexpected
 * instead of letting the graph show wrong numbers.
 */
export function parseCalendar(html: string): ContributionCalendar {
  // Each day is a <td> whose count is in a separate <tool-tip for="{td id}">.
  const counts = new Map<string, number | null>();
  Array.from(html.matchAll(/(<tool-tip\s[^>]*>)([^<]*)<\/tool-tip>/g)).forEach(
    ([, tag, text]) => {
      const id = getAttribute(tag, 'for');
      if (id) counts.set(id, parseCount(text));
    },
  );

  const days = Array.from(html.matchAll(/<td\s[^>]*data-date=[^>]*>/g))
    .map(([tag]) => {
      const date = getAttribute(tag, 'data-date') ?? '';
      const count = counts.get(getAttribute(tag, 'id') ?? '');
      const time = Date.parse(`${date}T00:00:00Z`);
      // Date.parse can roll impossible dates over, such as Feb 30 to Mar 2.
      if (count == null || Number.isNaN(time) || toISODate(time) !== date) {
        throw new Error(`Could not read the contributions for "${date}"`);
      }
      return {
        date,
        weekday: new Date(time).getUTCDay(),
        contributionCount: count,
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  if (days.length < 364) {
    throw new Error(
      `Expected a year of contributions, got ${days.length} days`,
    );
  }

  days.slice(1).forEach(({ date }, index) => {
    const previous = days[index].date;
    if (toISODate(Date.parse(`${previous}T00:00:00Z`) + DAY_MS) !== date) {
      throw new Error(
        `Expected consecutive days, got ${previous} then ${date}`,
      );
    }
  });

  // Prefer GitHub's own total, so the page matches the profile. It can be
  // higher than the sum of the days: on Sundays the calendar drops its oldest
  // week, but the total still includes it.
  const statedTotal = parseCount(
    html.match(/[\d,]+\s+contributions?\s+in the last year/)?.[0] ?? '',
  );
  const totalContributions =
    statedTotal ?? days.reduce((sum, day) => sum + day.contributionCount, 0);

  const weeks: ContributionCalendar['weeks'] = [];
  days.forEach((day) => {
    if (day.weekday === 0 || weeks.length === 0) {
      weeks.push({ contributionDays: [] });
    }
    weeks[weeks.length - 1].contributionDays.push(day);
  });

  return { totalContributions, weeks };
}
