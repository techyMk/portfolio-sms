import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Sets the last word in the italic serif, the site's signature detail. */
export function Accented({ children }: { children: string }) {
  const at = children.lastIndexOf(" ") + 1;
  return (
    <>
      {children.slice(0, at)}
      <span className="accent-serif">{children.slice(at)}</span>
    </>
  );
}

export function Heading({
  children,
  text,
  action,
  className,
}: {
  children: string;
  text?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-xl">
        <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight md:text-5xl md:leading-tight">
          <Accented>{children}</Accented>
        </h2>
        {text && <p className="mt-4 leading-relaxed text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="container-x pb-6 pt-36 md:pb-10 md:pt-48">
      <h1 className="rise max-w-4xl text-balance text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl md:leading-[1.05]">
        <Accented>{title}</Accented>
      </h1>
      {children && (
        <div
          className="rise mt-7 max-w-2xl space-y-3 text-lg leading-relaxed text-muted"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5 text-muted", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span aria-hidden="true" className="mt-[0.7em] size-1 shrink-0 rounded-full bg-foreground" />
          {item}
        </li>
      ))}
    </ul>
  );
}
