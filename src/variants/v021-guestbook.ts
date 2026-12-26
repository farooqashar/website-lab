type Signature = { name: string; message: string };

export function readGuestbook(raw: string | null): Signature[] {
  if (!raw) return [];
  try {
    const decoded: unknown = JSON.parse(raw);
    if (!Array.isArray(decoded)) return [];
    return decoded.filter((entry): entry is Signature => (
      typeof entry?.name === 'string' && typeof entry?.message === 'string'
    )).slice(0, 20);
  } catch {
    return [];
  }
}

export function addSignature(entries: Signature[], name: string, message: string): Signature[] | null {
  const entry = { name: name.trim(), message: message.trim() };
  if (!entry.name || !entry.message) return null;
  return [entry, ...entries].slice(0, 20);
}

export function loadGuestbook(readSaved: () => string | null, fallback: Signature[] = []): Signature[] {
  try { return readGuestbook(readSaved()); }
  catch { return fallback; }
}
