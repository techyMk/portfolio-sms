import { Stagger, StaggerItem } from "@/components/effects/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading title="Recognition" aside="GATE &#183; PSU" />
        <Stagger>
          {achievements.map((a) => (
            <StaggerItem key={a.title}>
              <div className="grid gap-2 border-b border-line py-7 last:border-b-0 md:grid-cols-12 md:gap-8">
                <h3 className="font-display text-lg font-semibold tracking-tight md:col-span-4">
                  {a.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted md:col-span-8 md:text-base">
                  {a.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
