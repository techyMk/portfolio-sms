import { Reveal } from "@/components/effects/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/lib/data";

export default function Skills() {
  const total = skills.reduce((count, group) => count + group.items.length, 0);

  return (
    <section id="skills" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading
          title="Toolbox"
          aside={`${total} tools`}
          lede="Design, simulation, programming, and project-controls tooling used across research and industry work."
        />
        <div>
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 border-b border-line py-7 last:border-b-0 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <h3 className="meta-label text-foreground">{group.category}</h3>
              </div>
              <Reveal className="lg:col-span-8">
                <p className="font-mono text-xs leading-7 text-muted">
                  {group.items.map((item) => item.name).join(" · ")}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
