export const departureFilters = ['All', 'Work', 'Education', 'Projects', 'Travel'] as const;
export type DepartureFilter = typeof departureFilters[number];

export function filterDepartures<T extends { category: Exclude<DepartureFilter, 'All'> }>(
  departures: readonly T[], filter: DepartureFilter,
): readonly T[] {
  return filter === 'All' ? departures : departures.filter(({ category }) => category === filter);
}
