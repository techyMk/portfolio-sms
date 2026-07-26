import { Stagger, StaggerItem } from "@/components/effects/Reveal";
import Figure from "@/components/Figure";
import SectionHeading from "@/components/SectionHeading";
import { fig, internships } from "@/lib/data";

export default function Internships() {
  return (
    <section id="internships" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading
          title="Research internships"
          aside="IIT Madras &#183; Purdue"
        />

        <Stagger className="grid gap-10 md:grid-cols-2">
          {internships.map((internship, index) => (
            <StaggerItem key={internship.org}>
              <article className="group">
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {internship.org}
                  </h3>
                  <p className="meta-label text-faint">{internship.type}</p>
                </div>
                <Figure
                  n={fig.internship(index)}
                  src={internship.image.src}
                  alt={internship.image.alt}
                  hint={internship.image.hint}
                  caption={internship.image.caption}
                  imageClassName="aspect-[16/9]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
