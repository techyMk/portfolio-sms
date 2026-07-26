"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { fig, projects, type Project } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import SmartImage from "@/components/effects/SmartImage";
import { cn } from "@/lib/utils";

type ProjectTab = "cfd" | "design";

const tabs: { id: ProjectTab; label: string; count: number }[] = [
  { id: "cfd", label: "CFD studies", count: projects.cfd.length },
  { id: "design", label: "Design work", count: projects.design.length },
];

function ProjectCard({ project, n }: { project: Project; n: number }) {
  return (
    <article className="group">
      <SmartImage
        src={project.image.src}
        alt={project.image.alt}
        hint={project.image.hint}
        className="aspect-[16/10] w-full overflow-hidden border border-line"
        imgClassName="transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <p className="mt-4 flex items-baseline gap-2 font-mono text-[0.6875rem] text-faint">
        <span className="text-accent">Fig. {n}</span>
        <span aria-hidden="true">&#8212;</span>
        <span>{project.image.caption}</span>
      </p>
      <h3 className="mt-2 font-display text-lg font-semibold tracking-tight">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      <p className="mt-4 font-mono text-[0.6875rem] text-faint">
        Methods <span aria-hidden="true">&#8212;</span> {project.tech.join(" · ")}
      </p>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline group/link mt-4 inline-flex items-center gap-1 text-sm text-foreground"
          aria-label={`View case study — ${project.title}`}
        >
          View case study
          <ArrowUpRight
            className="size-3.5 text-faint transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-accent"
            aria-hidden="true"
          />
        </a>
      )}
    </article>
  );
}

export default function Projects() {
  const [tab, setTab] = useState<ProjectTab>("cfd");

  return (
    <section id="projects" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading
          title="Selected work"
          aside={projects.cfd.length + projects.design.length + " entries"}
          lede="Numerical simulation studies and mechanical design work, presented as short abstracts."
        />

        <Reveal>
          <div
            role="tablist"
            aria-label="Project category"
            className="mb-12 flex gap-8 border-b border-line"
          >
            {tabs.map(({ id, label, count }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`projects-tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`projects-panel-${id}`}
                tabIndex={tab === id ? 0 : -1}
                onClick={() => setTab(id)}
                onKeyDown={(e) => {
                  const i = tabs.findIndex((t) => t.id === id);
                  let target: ProjectTab | null = null;
                  if (e.key === "ArrowRight") {
                    target = tabs[(i + 1) % tabs.length].id;
                  } else if (e.key === "ArrowLeft") {
                    target = tabs[(i - 1 + tabs.length) % tabs.length].id;
                  } else if (e.key === "Home") {
                    target = tabs[0].id;
                  } else if (e.key === "End") {
                    target = tabs[tabs.length - 1].id;
                  }
                  if (target) {
                    e.preventDefault();
                    setTab(target);
                    document
                      .getElementById("projects-tab-" + target)
                      ?.focus();
                  }
                }}
                className={cn(
                  "meta-label relative -mb-px pb-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                  tab === id
                    ? "text-foreground"
                    : "text-faint hover:text-muted"
                )}
              >
                {label} ({count})
                {tab === id && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Reveal gates the scroll-in entrance; the keyed inner div replays
            .fade-up on tab switch once the wrapper is shown */}
        <Reveal>
          <div
            key={tab}
            role="tabpanel"
            id={`projects-panel-${tab}`}
            aria-labelledby={`projects-tab-${tab}`}
            tabIndex={projects[tab].some((p) => p.link) ? undefined : 0}
            className="fade-up grid gap-x-6 gap-y-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects[tab].map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                n={tab === "cfd" ? fig.cfd(index) : fig.design(index)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
