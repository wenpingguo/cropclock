/** Longest growing-tips text, in characters, for each language. */
export const CARE_NOTES_MAX = 2000;

/** Growing tips are stored one per line. Returns each non-blank tip, trimmed. */
export function careTips(notes: string | null | undefined): string[] {
  return (notes ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}
