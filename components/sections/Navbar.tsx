"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav, site } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        // return focus to the toggle before the panel collapses
        if (panelRef.current?.contains(document.activeElement)) {
          toggleRef.current?.focus();
        }
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Collapse the mobile panel if the viewport crosses the md breakpoint
  // while open (48rem = Tailwind v4 default md, rem-based like `md:`)
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 48rem)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "border-b border-line bg-background/90 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-surface-2 focus:px-4 focus:py-2 text-sm font-medium text-foreground"
      >
        Skip to content
      </a>

      <nav aria-label="Primary" className="container-x">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:rounded-sm"
          >
            {/* Logotype: deliberate one-off tracking (0.18em), not meta-label */}
            <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-foreground">
              Senthil Murugan
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-underline meta-label text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:rounded-sm"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.resume}
              download
              className="group meta-label flex items-center gap-1 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:rounded-sm"
            >
              Resume
              <ArrowUpRight
                className="size-3 text-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <Button
            ref={toggleRef}
            size="icon"
            variant="ghost"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </nav>

      {/* Mobile panel — pure-CSS expand/collapse via grid-template-rows;
          `invisible` removes collapsed content from the tab order */}
      <div
        id="mobile-nav"
        ref={panelRef}
        className={cn(
          "grid transition-all duration-300 ease-out md:hidden",
          open
            ? "visible grid-rows-[1fr] border-t border-line opacity-100"
            : "invisible grid-rows-[0fr] border-t border-transparent opacity-0"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="container-x flex flex-col py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="meta-label block border-b border-line py-3.5 text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.resume}
                download
                onClick={() => setOpen(false)}
                className="meta-label flex items-center gap-1.5 py-3.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                Download resume
                <ArrowUpRight className="size-3 text-accent" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
