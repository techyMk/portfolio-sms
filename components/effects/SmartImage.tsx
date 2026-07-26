"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

type SmartImageProps = {
  src: string;
  alt: string;
  /** short mono note shown inside the pending-figure area */
  hint?: string;
  /** set for any above-the-fold/LCP image — eager load + high fetchPriority
   *  (used by the hero Fig. 1 figure) */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

/**
 * Renders the real image if it exists in /public; otherwise a hatched
 * engineering-drawing void with a mono note. Drop the actual file at the
 * given path and it appears automatically.
 */
export default function SmartImage({
  src,
  alt,
  hint,
  priority = false,
  className,
  imgClassName,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Images can settle before hydration attaches onLoad/onError (cache hits,
  // bfcache). Reconcile already-complete images at ref-attach time.
  const reconcile = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, []);

  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={reconcile}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 z-10 size-full object-cover transition-opacity duration-500",
            // priority images must be paintable pre-hydration: LCP cannot
            // wait for React state to flip
            loaded || priority ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}

      {/* Hatched drawing void underneath */}
      <div
        role={failed ? "img" : undefined}
        aria-label={failed ? alt : undefined}
        aria-hidden={failed ? undefined : true}
        className="hatch absolute inset-0"
      >
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-1 p-4">
          {hint && (
            <span className="meta-label text-faint">{hint}</span>
          )}
          <span className="font-mono text-[0.625rem] text-faint">
            image pending — {src}
          </span>
        </div>
      </div>
    </div>
  );
}
