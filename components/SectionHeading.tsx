import { Reveal } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  /** small mono line above the title, e.g. "Selected work — 2023–2026" */
  kicker?: string;
  /** right-aligned mono meta, e.g. "5 studies" */
  aside?: string;
  /** large intro sentence below the header rule */
  lede?: string;
  className?: string;
  /** id for the h2, for aria-labelledby references */
  id?: string;
};

/**
 * Editorial section header: hairline rule, display title, optional mono
 * kicker/aside, optional large lede.
 */
export default function SectionHeading({
  title,
  kicker,
  aside,
  lede,
  className,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-12 md:mb-16", className)}>
      <header>
        <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
          <div>
            {kicker && (
              <p className="meta-label mb-3 text-accent">{kicker}</p>
            )}
            <h2
              id={id}
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {title}
            </h2>
          </div>
          {aside && (
            <p className="meta-label hidden pb-1 text-faint sm:block">
              {aside}
            </p>
          )}
        </div>
        {lede && (
          <p className="mt-8 max-w-3xl font-display text-xl leading-snug tracking-tight text-muted md:text-2xl">
            {lede}
          </p>
        )}
      </header>
    </Reveal>
  );
}
