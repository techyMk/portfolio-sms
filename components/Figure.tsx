import SmartImage from "@/components/effects/SmartImage";
import { cn } from "@/lib/utils";

type FigureProps = {
  /** figure number, e.g. 1 → rendered "Fig. 1" */
  n: number;
  src: string;
  alt: string;
  caption: string;
  hint?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  imgClassName?: string;
};

/**
 * Report-style figure: image with a "Fig. n — caption" line underneath.
 * Figure numbers are real references — keep them sequential in page order.
 */
export default function Figure({
  n,
  src,
  alt,
  caption,
  hint,
  priority,
  className,
  imageClassName,
  imgClassName,
}: FigureProps) {
  return (
    <figure className={className}>
      <SmartImage
        src={src}
        alt={alt}
        hint={hint}
        priority={priority}
        className={cn("w-full border border-line", imageClassName)}
        imgClassName={imgClassName}
      />
      <figcaption className="mt-3 flex items-baseline gap-2 font-mono text-[0.6875rem] text-faint">
        <span className="text-accent">Fig. {n}</span>
        <span aria-hidden="true">—</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
