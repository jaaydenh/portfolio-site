import { getContributions } from '../lib/github';
import snapshot from './calendar.json';

export type Calendar = typeof snapshot & { total?: number };

export async function contributionCalendar(): Promise<Calendar> {
  const calendar = await getContributions();
  // Keep the date range visible when the public calendar is unavailable.
  if (!calendar) return snapshot;
  const days = calendar.weeks.flatMap((week) => week.contributionDays);
  return {
    start: days[0].date,
    counts: days.map((day) => day.contributionCount),
    total: calendar.totalContributions,
  };
}
