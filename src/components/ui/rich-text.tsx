import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/format";

/**
 * The house inline syntax for long-form copy. Content strings understand exactly
 * two things:
 *
 *   [label](/internal/path)   a link in running text
 *   *italic*                  <em>: a romanised term, the title of a work, emphasis
 *
 * Nothing else is interpreted, and nothing is ever injected as HTML: the string
 * is parsed into React nodes. Links must be internal (they start with "/"); any
 * other target is rendered as its plain label.
 */

// [label](target)  |  *italic*  (an asterisk pair hugging its text, so "5 * 3" is left alone)
const INLINE = /\[([^[\]]+)\]\(([^()\s]+)\)|\*([^*\s](?:[^*]*[^*\s])?)\*/g;

// `link-text` draws its underline in ink; inside an `on-dark` section it needs a light one.
const LINK_CLASS = "link-text [.on-dark_&]:decoration-bone/40 [.on-dark_&]:hover:decoration-current";

const isInternalPath = (target: string) => target.startsWith("/") && !target.startsWith("//");

function parseInline(text: string, key: string, insideLink: boolean): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0;
    const id = `${key}${index++}`;
    if (start > last) out.push(text.slice(last, start));

    const [, label, target, italic] = match;
    if (italic !== undefined) {
      out.push(<em key={id}>{parseInline(italic, `${id}-`, insideLink)}</em>);
    } else if (!insideLink && isInternalPath(target)) {
      out.push(
        <Link key={id} href={target} className={LINK_CLASS}>
          {parseInline(label, `${id}-`, true)}
        </Link>,
      );
    } else {
      // An external or malformed target, or a link nested in a link: keep the words, drop the link.
      out.push(...parseInline(label, `${id}-`, insideLink));
    }
    last = start + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** One paragraph's inline content. With `className`, it is wrapped in a `<span>`. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const nodes = parseInline(text, "r", false);
  return className ? <span className={className}>{nodes}</span> : <>{nodes}</>;
}

/**
 * A run of paragraphs. `className` styles the wrapper (type scale, colour, measure);
 * paragraphs are spaced one line apart unless the wrapper brings its own `space-y-*`.
 */
export function RichParagraphs({
  paragraphs,
  className,
  paragraphClassName,
}: {
  paragraphs: string[];
  className?: string;
  paragraphClassName?: string;
}) {
  if (paragraphs.length === 0) return null;
  const ownSpacing = Boolean(className && /(?:^|[\s:])(?:space-y-|gap-)/.test(className));
  return (
    <div className={cx(!ownSpacing && "space-y-[1.1em]", className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className={paragraphClassName}>
          <RichText text={paragraph} />
        </p>
      ))}
    </div>
  );
}
