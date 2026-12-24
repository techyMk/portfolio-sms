"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { nav, resumeUrl, site } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:pt-6">
      <a
        href="#content"
        className="btn btn-primary pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        Skip to content
      </a>
      <div className="pointer-events-auto mx-auto w-full max-w-sm rounded-[1.75rem] border border-line-strong/70 bg-[#141414]/90 shadow-2xl shadow-black/60 backdrop-blur-md lg:w-fit lg:max-w-none">
        <div className="flex items-center gap-1 p-1.5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label={`${site.name}, home`}
            className="accent-serif grid size-11 shrink-0 place-items-center rounded-full border border-foreground/70 text-lg"
          >
            SM
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="flex h-11 items-center rounded-full px-4 text-sm text-muted transition-colors hover:text-foreground aria-[current=page]:bg-[#262626] aria-[current=page]:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {resumeUrl && (
            <a href={resumeUrl} download className="btn btn-primary hidden lg:inline-flex">
              <Download className="size-4" aria-hidden="true" />
              CV
            </a>
          )}

          <span className="grow truncate px-2 text-sm lg:hidden">{site.name}</span>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="grid size-11 shrink-0 place-items-center rounded-full lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Main"
          className={cn("max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-line lg:hidden", !open && "hidden")}
        >
          <ul className="p-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="block rounded-full px-4 py-3 text-lg text-muted aria-[current=page]:bg-[#262626] aria-[current=page]:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {resumeUrl && (
              <li>
                <a href={resumeUrl} download className="btn btn-primary mt-3 w-full">
                  <Download className="size-4" aria-hidden="true" />
                  Download CV
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
