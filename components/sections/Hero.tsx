import { ArrowRight, Download } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import Figure from "@/components/Figure";
import SmartImage from "@/components/effects/SmartImage";
import { Button } from "@/components/ui/button";
import { fig, hero, site } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative grid min-h-svh grid-rows-[1fr_auto] overflow-hidden pt-24 [@media(max-height:900px)]:pt-20"
    >
      {/* Copy + workstation figure */}
      <div className="container-x grid content-center gap-12 py-10 lg:grid-cols-12 lg:items-center lg:gap-16 [@media(max-height:900px)]:py-6">
        <div className="lg:col-span-7">
        <Reveal y={8}>
          <p className="meta-label mb-6 flex items-center gap-3 text-accent">
            <span
              aria-hidden="true"
              className="inline-block size-1.5 rounded-full bg-accent"
            />
            {hero.badge}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="font-display text-[clamp(2.2rem,3.4vw,2.8rem)] font-semibold leading-[1.06] tracking-tight">
            <span className="block text-muted">{hero.heading.line1}</span>
            <span className="block text-foreground">{hero.heading.line2}</span>
            <span className="block text-foreground">{hero.heading.line3}</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-7 max-w-xl">
          <p className="text-base leading-relaxed text-muted md:text-lg">
            {hero.description}
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-9">
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild>
              <a href="#projects">
                View projects
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={site.resume} download>
                <Download aria-hidden="true" />
                Download resume
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#contact">Contact</a>
            </Button>
          </div>
        </Reveal>
        </div>

        <div className="fade-up lg:col-span-5">
          <Figure
            n={fig.hero}
            src={hero.image.src}
            alt={hero.image.alt}
            hint={hero.image.hint}
            caption={hero.image.caption}
            imageClassName="aspect-[5/4]"
          />
        </div>
      </div>

      {/* Signature figure — a frame from the repo's own LBM simulation.
          CSS-only entrance: this is the LCP image, so it must be paintable
          before hydration (no JS-gated Reveal) */}
      <div className="relative">
        <div className="container-x">
          <div className="fade-up">
            <SmartImage
              src={hero.plate.src}
              alt={hero.plate.alt}
              hint={hero.plate.hint}
              priority
              className="aspect-[12/5] max-h-[38svh] w-full border border-line [@media(max-height:900px)]:max-h-[28svh]"
            />
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pb-5 pt-3">
            <p className="flex items-baseline gap-2 font-mono text-[0.6875rem] text-faint">
              <span className="text-accent">Fig. {fig.diagram}</span>
              <span aria-hidden="true">&#8212;</span>
              <span>{hero.plate.caption}</span>
            </p>
            <p className="meta-label hidden text-faint sm:block">
              Fluent &#183; OpenFOAM &#183; Python &#183; MATLAB
            </p>
          </div>
        </div>

        {/* Ground-truth meta strip */}
        <div className="border-t border-line">
          <div className="container-x meta-label grid grid-cols-1 gap-y-1 py-4 text-faint sm:grid-cols-3">
            <p>IIT Gandhinagar &#8212; Research</p>
            <p className="sm:text-center">Prev: L&amp;T Minerals &amp; Metals</p>
            <p className="flex items-center gap-2 sm:justify-end">
              <span
                aria-hidden="true"
                className="inline-block size-1.5 rounded-full bg-accent"
              />
              Open to collaboration
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
