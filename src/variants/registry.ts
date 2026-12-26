import type { ComponentType } from 'react';

type VariantModule = { default: ComponentType };
type VariantLoader = () => Promise<VariantModule>;

const modules = import.meta.glob<VariantModule>('./v*.tsx');
const variants = new Map<number, VariantLoader>();

for (const [path, loader] of Object.entries(modules)) {
  const match = /^\.\/v(\d{3})\.tsx$/.exec(path);
  if (!match) continue;
  const id = Number(match[1]);
  if (id >= 1 && id <= 100) variants.set(id, loader);
}

export const IMPLEMENTED_IDS: Set<number> = new Set(variants.keys());

export function getVariantLoader(id: number): VariantLoader | undefined {
  return variants.get(id);
}
