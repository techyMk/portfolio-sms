"use client";

import {
  Children,
  cloneElement,
  isValidElement,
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
 * A <noscript> fallback in layout.tsx keeps content visible without JS.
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
    // keyboard focus into still-hidden content reveals it immediately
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

/** Quiet fade-and-rise scroll reveal — short travel, quick settle. */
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

type StaggerProps = {
  children: ReactNode;
  className?: string;
};

/** Container that staggers its <StaggerItem> children into view. */
export function Stagger({ children, className }: StaggerProps) {
  const { ref, shown } = useInViewOnce<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("stagger", shown && "stagger-shown", className)}
    >
      {Children.map(children, (child, i) =>
        isValidElement<{ style?: CSSProperties }>(child)
          ? cloneElement(child, {
              style: {
                ...child.props.style,
                ["--reveal-delay" as string]: `${i * 0.06}s`,
              },
            })
          : child
      )}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("stagger-item", className)} style={style}>
      {children}
    </div>
  );
}
