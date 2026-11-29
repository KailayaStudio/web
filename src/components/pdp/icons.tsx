import type { ReactNode, SVGProps } from "react";

/**
 * Three small line icons for the buy column's assurance lines, drawn to the same
 * rules as src/components/icons/ui.tsx: 20×20, 1.25 stroke, round caps, no fill,
 * currentColor, decorative.
 */
type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

function Icon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/** A box tied with a ribbon. */
export function IconGift(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 7.25h13v3h-13zM4.5 10.25v6.5h11v-6.5M10 7.25v9.5" vectorEffect="non-scaling-stroke" />
      <path
        d="M10 7.25C8.9 4.9 6.4 4.1 5.9 5.4c-.45 1.2 1.6 1.85 4.1 1.85ZM10 7.25c1.1-2.35 3.6-3.15 4.1-1.85.45 1.2-1.6 1.85-4.1 1.85Z"
        vectorEffect="non-scaling-stroke"
      />
    </Icon>
  );
}

/** A cut stone seen from the side: table, crown facets, pavilion. */
export function IconStone(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6.25 4.25h7.5L17 8l-7 8.25L3 8l3.25-3.75Z" vectorEffect="non-scaling-stroke" />
      <path d="M3 8h14M8 4.25 7.25 8 10 16.25 12.75 8 12 4.25" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

/** A clock face: something that is on its way. */
export function IconClock(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10" cy="10" r="6.75" vectorEffect="non-scaling-stroke" />
      <path d="M10 6.25V10l2.5 1.75" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

/** A magnifier with a plus: "view larger". */
export function IconZoom(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8.75" cy="8.75" r="5.5" vectorEffect="non-scaling-stroke" />
      <path d="m12.75 12.75 4.25 4.25M8.75 6.5v4.5M6.5 8.75H11" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}
