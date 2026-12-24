import Image from "next/image";
import { BulletList, Heading, PageHeader } from "@/components/ui";
import { research, site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Research Interests",
  `${site.name}'s research interests: heat transfer, computational fluid dynamics, fluid mechanics and advanced thermal systems.`,
  "/research"
);

export default function ResearchPage() {
  return (
    <>
      <PageHeader title={research.title}>
        <p>{research.intro}</p>
      </PageHeader>
      <div className="container-x space-y-16 py-14">
        <figure>
          <Image
            src="/assets/stock/film-blue.webp"
            alt="Swirling colours in a soap film"
            width={1800}
            height={1200}
            sizes="(min-width: 1250px) 1176px, 100vw"
            className="aspect-[21/9] w-full rounded-3xl object-cover border border-line"
          />
          <figcaption className="mt-3 text-sm text-muted">
            Flow in a soap film. Stock photo.
          </figcaption>
        </figure>
        <section>
          <Heading>Research and Technical Interests</Heading>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {research.areas.map((a) => (
              <article key={a.title} className="panel p-6 md:p-8">
                <h3 className="text-xl font-semibold">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{a.text}</p>
                {a.topics.length > 0 && <BulletList items={a.topics} className="mt-5" />}
              </article>
            ))}
          </div>
        </section>
        {research.outputs.length > 0 && (
          <section className="border-t border-line pt-12">
            <Heading>Publications and Presentations</Heading>
            <ul className="mt-8 space-y-5">
              {research.outputs.map((o) => (
                <li key={o.title}>
                  <p className="font-semibold">
                    {o.url ? (
                      <a href={o.url} target="_blank" rel="noopener noreferrer" className="text-foreground underline">{o.title}</a>
                    ) : o.title}
                  </p>
                  <p className="text-muted">{o.type} · {o.venue} · {o.year}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="border-t border-line pt-12">
          <Heading>{research.goal.title}</Heading>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{research.goal.text}</p>
        </section>
      </div>
    </>
  );
}
