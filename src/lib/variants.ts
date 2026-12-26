import { CONCEPTS, type Category } from '../data/concepts.ts';

export const STATUSES = ['All', 'Live', 'Planned'] as const;
export type Status = (typeof STATUSES)[number];

export function variantPath(id: number) {
  return `/v/${id}`;
}

export function formatId(id: number) {
  return String(id).padStart(3, '0');
}

export function findConcept(value: string | undefined) {
  if (!value || !/^[1-9]\d{0,2}$/.test(value)) return undefined;
  return CONCEPTS.find(({ id }) => id === Number(value));
}

export function pickVariant(ids: Iterable<number>, current?: number) {
  const options = [...ids].filter((id) => id !== current);
  if (!options.length) return undefined;
  return options[Math.floor(Math.random() * options.length)];
}

export function filterConcepts(category: Category | 'All', status: Status, search: string, builtIds: ReadonlySet<number>) {
  const query = search.trim().toLowerCase();
  return CONCEPTS.filter((concept) => {
    const built = builtIds.has(concept.id);
    return (category === 'All' || concept.category === category)
      && (status === 'All' || (status === 'Live' ? built : !built))
      && [concept.title, concept.tagline, concept.category, concept.aesthetic, formatId(concept.id)]
        .some((text) => text.toLowerCase().includes(query));
  });
}
