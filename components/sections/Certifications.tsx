import { Reveal } from "@/components/effects/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading
          title="Certifications"
          aside="Coursera &#183; Udemy &#183; NPTEL"
        />
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="meta-label text-accent">
              {certifications.specialization.org}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
              {certifications.specialization.title}
            </h3>
            <ol className="mt-8">
              {certifications.specialization.courses.map((course, i) => (
                <li
                  key={course}
                  className="flex items-baseline gap-4 border-b border-line py-3.5 text-sm text-muted last:border-b-0"
                >
                  <span className="font-mono text-[0.6875rem] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{course}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="meta-label text-faint">Professional training</p>
            <div className="mt-2">
              {certifications.training.items.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-line py-5 last:border-b-0"
                >
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="meta-label mt-2 text-faint">{item.provider}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
