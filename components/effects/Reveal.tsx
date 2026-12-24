"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll reveals without a motion library: an IntersectionObserver flips a
 * class; the transition itself is pure CSS (see globals.css), so it costs
 * nothing on the main thread and reduced-motion is handled by the stylesheet.
 * Only position animates, so content stays visible without JS.
 */

function useInViewOnce<T extends HTMLElement>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      // .some(): IO may batch several records per callback; "was ever in
      // view" is the correct one-shot semantics
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    // keyboard focus settles the content immediately
    const onFocus = () => {
      setShown(true);
      io.disconnect();
    };
    el.addEventListener("focusin", onFocus, { once: true });
    return () => {
      io.disconnect();
      el.removeEventListener("focusin", onFocus);
    };
  }, [rootMargin]);

  return { ref, shown };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** transition delay in seconds */
  delay?: number;
  /** initial vertical offset in px */
  y?: number;
};

/** Quiet rise on scroll — short travel, quick settle. */
export function Reveal({ children, className, delay = 0, y = 12 }: RevealProps) {
  const { ref, shown } = useInViewOnce<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "reveal-shown", className)}
      style={
        {
          "--reveal-delay": delay ? `${delay}s` : undefined,
          "--reveal-y": y !== 12 ? `${y}px` : undefined,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
