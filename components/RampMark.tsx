import { cn } from "@/lib/utils";

/**
 * The site mark: a miniature colormap legend — three ramp stops with end
 * ticks, like the scale bar on a contour plot. Decorative.
 */
export default function RampMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 10"
      aria-hidden="true"
      className={cn("h-2.5 w-9", className)}
    >
      <rect x="1" y="3" width="11" height="4" fill="var(--color-ramp-cool)" />
      <rect x="12" y="3" width="11" height="4" fill="var(--color-ramp-mid)" />
      <rect x="23" y="3" width="11" height="4" fill="var(--color-ramp-hot)" />
      <line x1="1" y1="0.5" x2="1" y2="9.5" stroke="var(--color-faint)" strokeWidth="1" />
      <line x1="34.5" y1="0.5" x2="34.5" y2="9.5" stroke="var(--color-faint)" strokeWidth="1" />
    </svg>
  );
}
