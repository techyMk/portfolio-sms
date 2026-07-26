import { Stagger, StaggerItem } from "@/components/effects/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { research } from "@/lib/data";

export default function ResearchVision() {
  return (
    <section id="research" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading title={research.title} lede={research.subtitle} />
        <Stagger className="grid gap-12 md:grid-cols-2 md:gap-16">
          {research.cards.map((card, index) => (
            <StaggerItem key={card.title}>
              <div>
                <span
                  aria-hidden="true"
                  className={
                    "block h-0.5 w-10 " +
                    (index === 0 ? "bg-ramp-hot" : "bg-ramp-cool")
                  }
                />
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
                  {card.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
