export const cartridgeMenu = ['Profile', 'Projects', 'Work', 'Travel', 'Contact / Résumé'] as const;

export type CartridgePage = typeof cartridgeMenu[number];

export function moveCursor(cursor: number, direction: -1 | 1): number {
  return (cursor + direction + cartridgeMenu.length) % cartridgeMenu.length;
}
