import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BulletList, Heading, PageHeader } from "@/components/ui";
import { about, site, teaching } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "About",
  `About ${site.name}: from B.E. at GCE Salem and industrial projects at L&T to M.Tech in Mechanical Engineering at IIT Gandhinagar.`,
  "/about"
);

export default function AboutPage() {
  const [lead, ...rest] = about.body;
  return (
    <>
      <PageHeader title={about.title}>
        <p>{lead}</p>
      </PageHeader>
      <div className="container-x space-y-16 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="max-w-2xl space-y-5 leading-relaxed text-muted">
            {rest.map((p) => <p key={p}>{p}</p>)}
            <Link href="/experience" className="btn btn-outline">
              Experience and education
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="dots relative aspect-[4/3] overflow-hidden rounded-3xl border border-line lg:aspect-auto">
            <Image src="/assets/stock/turbine.webp" alt="Fan blades of a jet engine" fill sizes="(min-width: 1024px) 460px, 100vw" className="object-cover" />
          </div>
        </div>
        <section className="border-t border-line pt-12">
          <Heading>{about.approach.title}</Heading>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
            {about.approach.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
        <section className="border-t border-line pt-12">
          <Heading>{teaching.title}</Heading>
          <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-muted">
            {teaching.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section className="panel p-6 md:p-8">
              <h3 className="mb-4 text-lg font-semibold">Areas of Knowledge Sharing</h3>
              <BulletList items={teaching.areas} />
            </section>
            <section className="panel p-6 md:p-8">
              <h3 className="mb-4 text-lg font-semibold">Future Possibilities</h3>
              <BulletList items={teaching.future} />
            </section>
          </div>
        </section>
        <section className="border-t border-line pt-12">
          <Heading>{about.philosophy.title}</Heading>
          <p className="mt-6 text-lg text-muted">{about.philosophy.intro}</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {about.philosophy.pillars.map((p) => (
              <li key={p.title} className="panel p-6 leading-relaxed text-muted">
                <strong className="block text-lg text-foreground">{p.title}</strong> {p.text}
              </li>
            ))}
          </ul>
          <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-muted">
            {about.philosophy.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <p className="accent-serif mt-10 text-3xl md:text-4xl">{site.closing}</p>
        </section>
      </div>
    </>
  );
}
