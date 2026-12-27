const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Months are counted from year 0 so that ranges can be compared and subtracted. */
export function monthIndex(year: number, month: number): number {
  return year * 12 + month;
}

export function formatMonth(index: number): string {
  return `${MONTHS[index % 12].slice(0, 3)} ${Math.floor(index / 12)}`;
}

/**
 * Reads "June 2023 - August 2023", "September 2025 - Present" the single month "January 2021", or the year-only "2019 - 2023".
 * Year-only ranges are drawn as an academic year: September through June.
 */
export function parseDateRange(dates: string, present: number) {
  const [from, to = from] = dates.split(' - ');
  const read = (part: string, fallbackMonth: number) => {
    if (part === 'Present') return present;
    const [first, second] = part.split(' ');
    return second ? monthIndex(Number(second), MONTHS.indexOf(first)) : monthIndex(Number(first), fallbackMonth);
  };
  return { start: read(from, 8), end: read(to, 5), approximate: !from.includes(' ') };
}

export function activeAt<T extends { start: number; end: number }>(spans: readonly T[], month: number): T[] {
  return spans.filter(({ start, end }) => start <= month && month <= end);
}

/** A short, stable, hex identifier for decorative commit hashes. */
export function shortHash(text: string): string {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

export type Edge = readonly [from: string, to: string];

/** The selected node plus everything upstream and downstream of it. */
export function lineage(edges: readonly Edge[], id: string): Set<string> {
  const found = new Set([id]);
  for (const [near, far] of [[0, 1], [1, 0]] as const) {
    const queue = [id];
    for (const current of queue) {
      for (const edge of edges) {
        if (edge[near] === current && !queue.includes(edge[far])) {
          queue.push(edge[far]);
          found.add(edge[far]);
        }
      }
    }
  }
  return found;
}

export function neighbors(edges: readonly Edge[], id: string): string[] {
  return edges.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));
}

export const MARKET_FUNCTIONS = ['PROJ', 'EXP', 'TRVL', 'EDU', 'CONT'] as const;
export type MarketFunction = (typeof MARKET_FUNCTIONS)[number];

/** Accepts "exp", "EXP <GO>" or a ticker such as "LIRR". */
export function parseMarketCommand(input: string, tickers: readonly string[]) {
  const word = input.trim().toUpperCase().replace(/\s*<?GO>?$/, '').trim();
  const fn = MARKET_FUNCTIONS.find((name) => name === word);
  if (fn) return { kind: 'function', fn } as const;
  if (tickers.includes(word)) return { kind: 'ticker', ticker: word } as const;
  return { kind: 'unknown', word } as const;
}

/** Scrolls a horizontally overflowing chart so the point at `fraction` of its width is in the middle. */
export function centerScroll(container: { scrollLeft: number; scrollWidth: number; clientWidth: number } | null, fraction: number): void {
  if (container) container.scrollLeft = container.scrollWidth * fraction - container.clientWidth / 2;
}
