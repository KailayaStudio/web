import { Fragment } from "react";

/**
 * A collection's three values on one line, "Balance · Harmony · Inner strength". Each value
 * keeps its trailing dot and never breaks inside, so a line that wraps never starts with a dot.
 */
export function ValueList({ values, className }: { values: readonly string[]; className?: string }) {
  return (
    <p className={className}>
      {values.map((value, index) => (
        <Fragment key={value}>
          <span className="whitespace-nowrap">
            {value}
            {index < values.length - 1 ? (
              <>
                <span aria-hidden="true"> ·</span>
                <span className="sr-only">,</span>
              </>
            ) : null}
          </span>
          {index < values.length - 1 ? " " : null}
        </Fragment>
      ))}
    </p>
  );
}
