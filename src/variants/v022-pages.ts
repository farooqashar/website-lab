export const broadcastPages = {
  '100': 'Index',
  '101': 'Profile',
  '200': 'Projects',
  '300': 'Experience',
  '400': 'Travel / Life',
  '500': 'Contact / Résumé',
} as const;

export type BroadcastPage = keyof typeof broadcastPages;

export function tuneBroadcast(input: string): BroadcastPage | null {
  return Object.hasOwn(broadcastPages, input) ? input as BroadcastPage : null;
}
