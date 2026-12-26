export type Goal = 'project' | 'resume' | 'contact';

function increment(storage: Storage, key: string) {
  const count = Number(storage.getItem(key));
  storage.setItem(key, String(Number.isSafeInteger(count) && count >= 0 && count < Number.MAX_SAFE_INTEGER ? count + 1 : 1));
}

export function trackGoal(variantId: number, goal: Goal, label?: string): void {
  try {
    const storage = globalThis.localStorage;
    const key = `website-lab:v1:${variantId}:${goal}`;
    increment(storage, key);
    if (label) increment(storage, `${key}:${label}`);
  } catch {
    // Tracking must not interfere with navigation when storage is unavailable.
  }
}
