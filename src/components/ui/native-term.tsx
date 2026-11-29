import type { NativeName } from "@/lib/types";

export interface NativeTermProps {
  /** Optional in the data; with none, nothing is rendered. */
  native: NativeName | undefined;
  /** Append the English gloss, catalogue style: the term, a dash, what it means. */
  gloss?: boolean;
  className?: string;
}

/**
 * The original name of a thing, romanised and set in italics, with (optionally)
 * its English gloss after a dash.
 *
 * The italic itself comes from the base stylesheet: every `<i>` is the display
 * serif's true italic, sized to sit level with the text around it.
 */
export function NativeTerm({ native, gloss = false, className }: NativeTermProps) {
  if (!native) return null;

  // Content is typed with a straight apostrophe; set it as a proper one.
  const romanized = native.romanized.replace(/'/g, "’");
  const term = (
    <>
      <i>{romanized}</i>
      {gloss ? <> — {native.gloss}</> : null}
    </>
  );

  return className ? <span className={className}>{term}</span> : term;
}
