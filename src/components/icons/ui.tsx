import type { ReactNode, SVGProps } from "react";

/**
 * Interface icons — one hand, one weight.
 *
 * 20×20 grid, 1.25 stroke, round caps and joins, no fill, `currentColor`.
 * Decorative by default (`aria-hidden`): the control that holds an icon carries
 * the accessible name. Size with a class (`size-4`, `size-6`…); every shape is
 * `non-scaling-stroke`, so the line stays 1.25px at any size.
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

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

export function IconSearch(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8.75" cy="8.75" r="5.5" vectorEffect="non-scaling-stroke" />
      <path d="m12.75 12.75 4.25 4.25" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconBag(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.25 6.75h11.5l.75 10.5h-13l.75-10.5Z" vectorEffect="non-scaling-stroke" />
      <path d="M7.25 9.5v-4a2.75 2.75 0 0 1 5.5 0v4" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.75 5.25h14.5M2.75 10h14.5M2.75 14.75h14.5" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconClose(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m5 7.75 5 5 5-5" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m7.75 5 5 5-5 5" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 10h14M12.5 5.5 17 10l-4.5 4.5" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M17 10H3M7.5 5.5 3 10l4.5 4.5" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10 4.5v11M4.5 10h11" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconMinus(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 10h11" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m4.25 10.5 3.75 3.75 7.75-8.5" vectorEffect="non-scaling-stroke" />
    </Icon>
  );
}
