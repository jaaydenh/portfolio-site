import type { Calendar } from './calendar';
import { getRadius, getScale, getShade } from '../lib/contribution-scale';
export {
  MAX_RADIUS as maxRadius,
  SHADES as shades,
} from '../lib/contribution-scale';

const calendarDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const month = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  timeZone: 'UTC',
});
const day = 86400000;
export const cell = 12;
export const emptyDay = '#d4dfd1';

export function calendarLayout({ start, counts, total }: Calendar) {
  const first = Date.parse(start);
  const last = counts.length - 1;
  const weeks = Math.ceil(counts.length / 7);
  const date = (index: number) => calendarDate.format(first + index * day);
  const scale = getScale(counts);
  const dots = counts.map((count) => ({
    radius: getRadius(count, scale),
    fill: getShade(count, scale),
  }));
  const labels = counts.flatMap((_, i) => {
    const t = new Date(first + i * day);
    return t.getUTCDate() === 1 && i < counts.length - 16
      ? [{ name: month.format(t), week: Math.floor(i / 7) }]
      : [];
  });
  return {
    dots,
    date,
    labels,
    total: total ?? counts.reduce((a, b) => a + b, 0),
    weeks,
    last,
  };
}
