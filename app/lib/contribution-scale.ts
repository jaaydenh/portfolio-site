export const MAX_RADIUS = 5.5;
const MIN_RADIUS = 1.5;
export const SHADES = ['#438954', '#137c49', '#0e693e', '#0a432e'];

export interface Scale {
  max: number;
  /** Counts at the 25th, 50th and 75th percentile of active days. */
  quartiles: number[];
}

export function getScale(dailyCounts: number[]): Scale {
  const counts = dailyCounts.filter((count) => count > 0).sort((a, b) => a - b);

  return {
    max: counts[counts.length - 1] ?? 0,
    // Nearest rank: the smallest count that covers this share of the days.
    quartiles: [0.25, 0.5, 0.75].map(
      (q) => counts[Math.ceil(q * counts.length) - 1] ?? 0,
    ),
  };
}

// Area, not radius, is proportional to the count.
export function getRadius(count: number, { max }: Scale) {
  if (count === 0) return 0;
  return Math.max(MIN_RADIUS, Math.sqrt(count / max) * MAX_RADIUS);
}

export function getShade(count: number, { quartiles }: Scale) {
  return SHADES[quartiles.filter((quartile) => count > quartile).length];
}

/** The range of daily counts drawn in each shade, skipping unused shades. */
export function getRanges({ max, quartiles }: Scale) {
  return [...quartiles, max]
    .map((to, index) => ({ from: (quartiles[index - 1] ?? 0) + 1, to }))
    .filter(({ from, to }) => from <= to);
}
