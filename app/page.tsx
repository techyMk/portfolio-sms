import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Reveal } from "@/components/effects/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { Accented, Heading } from "@/components/ui";
import {
  about,
  certifications,
  facts,
  flowGallery,
  home,
  journey,
  projects,
  research,
  resumeUrl,
  site,
  skills,
} from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata = { alternates: { canonical: "/" } };

const order = (i: number) => ({ "--i": i }) as CSSProperties;

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="btn bg-surface-2 hover:bg-[#2a2a2a]">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

function Hero() {
  return (
    <section className="container-x relative flex min-h-svh flex-col items-center justify-center pb-24 pt-32 text-center">
      <p className="eyebrow rise">{site.role}</p>
      <h1
        style={order(1)}
        className="accent-serif rise mt-8 text-balance text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.95]"
      >
        {site.name}
      </h1>
      <p style={order(2)} className="rise mt-8 text-lg md:text-xl">
        {site.fields.join(" and ")}
      </p>
      <p style={order(3)} className="rise mt-4 max-w-xl leading-relaxed text-muted">
        {home.intro}
      </p>
      <div style={order(4)} className="rise mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/projects" className="btn btn-primary">Explore My Work</Link>
        {resumeUrl && (
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <Download className="size-4" aria-hidden="true" />
            View My Resume
          </a>
        )}
        <Link href="/contact" className="btn btn-outline">Get In Touch</Link>
      </div>
      <span aria-hidden="true" className="absolute bottom-0 h-14 w-px bg-gradient-to-b from-foreground to-transparent" />
    </section>
  );
}

/** The heading stays put while tilted pictures scroll past on both sides. */
function FlowGallery() {
  return (
    <section className="container-x grid gap-12 md:grid-cols-[1fr_1.25fr_1fr] md:gap-8">
      <div className="text-center md:sticky md:top-0 md:col-start-2 md:row-start-1 md:flex md:h-svh md:flex-col md:items-center md:justify-center">
        <h2 className="text-balance text-3xl font-medium tracking-tight md:text-5xl md:leading-tight">
          <Accented>{research.title}</Accented>
        </h2>
        <p className="mx-auto mb-7 mt-4 max-w-sm leading-relaxed text-muted">{about.body[5]}</p>
        <MoreLink href="/research">Research interests</MoreLink>
      </div>
      <div className="grid grid-cols-2 gap-5 md:contents">
        {[0, 1].map((side) => (
          <div
            key={side}
            className={cn(
              "space-y-5 md:row-start-1 md:space-y-52 md:py-32",
              side ? "pt-14 md:col-start-3 md:pt-80" : "md:col-start-1"
            )}
          >
            {flowGallery
              .filter((_, i) => i % 2 === side)
              .map((src, i) => (
                <div
                  key={src}
                  className={cn(
                    "relative aspect-square overflow-hidden rounded-3xl border border-line",
                    (i + side) % 2 ? "rotate-3" : "-rotate-3"
                  )}
                >
                  <Image src={src} alt="" fill sizes="(min-width: 768px) 340px, 50vw" className="object-cover" />
                </div>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  // A transparent cut-out replaces the existing photo once it is supplied.
  const portrait = process.env.HAS_PORTRAIT ? "portrait.png" : "hero.jpg";
  return (
    <>
      <Hero />
      <div className="space-y-28 py-20 md:space-y-44 md:py-28">
        <section className="container-x">
          <Heading
            text="Academic and industrial work in fluid dynamics, thermal engineering and project execution."
            action={<MoreLink href="/projects">View all projects</MoreLink>}
          >
            Featured projects
          </Heading>
          <ul className="mt-12 grid gap-5 md:grid-cols-12">
            {projects.slice(0, 3).map((p, i) => (
              <li key={p.slug} className={["md:col-span-7", "md:col-span-5", "md:col-span-12"][i]}>
                <Reveal y={24}><ProjectCard project={p} /></Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section className="container-x grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Reveal y={24}>
            <div className="dots relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface-2">
              <Image
                src={`/assets/images/${portrait}`}
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 1024px) 450px, 100vw"
                className="object-cover object-[45%_top]"
              />
            </div>
          </Reveal>
          <div>
            <Heading>{about.title}</Heading>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted">
              {home.about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ol className="my-10 border-t border-line">
              {journey.map((j) => (
                <li key={j.org} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                  <div>
                    <p className="font-medium">{j.org}</p>
                    <p className="mt-1 text-sm text-muted">{j.detail}</p>
                  </div>
                  <p className="accent-serif text-xl">{j.period}</p>
                </li>
              ))}
            </ol>
            <MoreLink href="/about">Know more about me</MoreLink>
          </div>
        </section>

        <section className="container-x">
          <Heading action={<MoreLink href="/skills">Skills and certifications</MoreLink>}>
            Technical skills
          </Heading>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-3xl font-medium tracking-tight md:gap-x-12 md:text-5xl md:leading-tight">
            {[...skills[0].items, ...skills[1].items].map((s, i) => (
              <li key={s.name} className={i % 2 ? "accent-serif text-muted" : ""}>{s.name}</li>
            ))}
          </ul>
          <ul className="mt-14 grid gap-x-10 border-t border-line md:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.title} className="border-b border-line py-5 md:border-0">
                <p className="font-medium">{c.title}</p>
                <p className="mt-1 text-sm text-muted">{[c.issuer, c.platform].filter(Boolean).join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <FlowGallery />

        <dl className="container-x grid gap-8 md:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-t border-line-strong pt-6">
              <dt className="mt-2 text-muted">{f.label}</dt>
              <dd className="accent-serif text-6xl md:text-7xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
