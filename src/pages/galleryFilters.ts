import { CATEGORIES } from '../data/concepts.ts';
import { STATUSES } from '../lib/variants.ts';

export function readGalleryFilters(params: URLSearchParams) {
  return {
    search: params.get('q') ?? '',
    category: CATEGORIES.find((value) => value === params.get('category')) ?? 'All',
    status: STATUSES.find((value) => value.toLowerCase() === params.get('status')) ?? 'All',
  } as const;
}

export function updateGalleryFilter(params: URLSearchParams, key: 'q' | 'category' | 'status', value: string) {
  const next = new URLSearchParams(params);
  if (value) next.set(key, value);
  else next.delete(key);
  return next;
}
