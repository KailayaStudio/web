import type { SVGProps } from "react";

/**
 * Two sliders — the "Filter" mark on the phone toolbar. Drawn here because the shared
 * interface icons (src/components/icons/ui.tsx) have none; same grid, stroke and caps.
 */
export function IconFilter(props: Omit<SVGProps<SVGSVGElement>, "children">) {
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
      <path d="M3 6.5h7.25M14.75 6.5H17M3 13.5h2.25M9.75 13.5H17" vectorEffect="non-scaling-stroke" />
      <circle cx="12.5" cy="6.5" r="2.25" vectorEffect="non-scaling-stroke" />
      <circle cx="7.5" cy="13.5" r="2.25" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
