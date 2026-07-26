import { Reveal } from "@/components/effects/Reveal";
import Figure from "@/components/Figure";
import SectionHeading from "@/components/SectionHeading";
import { experience, fig } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading title="Experience" aside="2024 — 2025" />
        <div className="space-y-20">
          {experience.map((e, i) => (
            <Reveal key={e.company + e.position}>
              <article className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-3">
                  <p className="font-mono text-sm text-faint">{e.duration}</p>
                  <p className="meta-label mt-3 text-muted">
                    {e.company}
                    <br />
                    {e.division}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                    {e.position}
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {e.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span aria-hidden="true" className="select-none text-accent">
                          &#8212;
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <Figure
                    n={fig.experience(i)}
                    src={e.image.src}
                    alt={e.image.alt}
                    hint={e.image.hint}
                    caption={e.image.caption}
                    imageClassName="aspect-[4/3]"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
