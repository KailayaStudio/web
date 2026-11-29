/**
 * Option values are stored in full ("Small — 15 cm", "45 cm / 18 in", "US 7").
 * For display they split into the choice itself and its measurement.
 */
export function splitOptionValue(value: string): { primary: string; secondary: string | null } {
  // The separator must stand alone ("S/M" is one choice, not a choice and a measurement).
  const match = /^(.+?)\s+[—–/]\s+(.+)$/.exec(value);
  if (match === null) return { primary: value.trim(), secondary: null };
  return { primary: match[1].trim(), secondary: match[2].trim() };
}

/** "a size", "a length", "an engraving" */
export function withArticle(noun: string): string {
  const word = noun.trim().toLowerCase();
  return `${/^[aeiou]/.test(word) ? "an" : "a"} ${word}`;
}

/** "Size: Medium — 16.5 cm" for each selected option of a bag line. */
export function describeSelection(options: Record<string, string>): string[] {
  return Object.entries(options).map(([name, value]) => `${name}: ${value}`);
}
