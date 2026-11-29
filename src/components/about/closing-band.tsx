import Link from "next/link";

export interface ClosingBandProps {
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
}

/** A slim last word before the footer: one line of heading and copy, two plain buttons. */
export function ClosingBand({ title, body, primary, secondary }: ClosingBandProps) {
  return (
    <section aria-labelledby="about-closing" className="border-t border-line bg-bone">
      <div className="shell flex flex-col gap-6 py-10 md:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div>
          <h2 id="about-closing" className="display-md">
            {title}
          </h2>
          <p className="mt-2 text-ink-soft">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Link href={primary.href} className="btn btn-primary">
            {primary.label}
          </Link>
          <Link href={secondary.href} className="btn btn-outline">
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
