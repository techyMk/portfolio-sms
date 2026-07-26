import { Reveal } from "@/components/effects/Reveal";
import Figure from "@/components/Figure";
import SectionHeading from "@/components/SectionHeading";
import { about, fig } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading
          title="About"
          aside="Gandhinagar, India"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Figure
              n={fig.about}
              src={about.image.src}
              alt={about.image.alt}
              hint={about.image.hint}
              caption={about.image.caption}
              imageClassName="aspect-[4/3.4]"
            />
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="max-w-2xl font-display text-xl leading-snug tracking-tight text-foreground md:text-2xl">
                {about.body}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <dl className="mt-14 max-w-2xl border-t border-line">
                {about.specs.map((spec) => (
                  <div
                    key={spec.key}
                    className="meta-label flex items-baseline justify-between gap-6 border-b border-line py-3"
                  >
                    <dt className="text-faint">{spec.key}</dt>
                    <dd className="text-right text-muted">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
