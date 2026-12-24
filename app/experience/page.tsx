import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BulletList, Heading, PageHeader } from "@/components/ui";
import { education, experience, site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Experience and Education",
  `${site.name}'s industrial experience at Larsen & Toubro and education at IIT Gandhinagar and GCE Salem.`,
  "/experience"
);

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience and Education" />
      <div className="container-x space-y-16 py-14">
        <section>
          <Heading>Professional Experience</Heading>
          {experience.map((job) => (
            <article key={job.org} className="mt-8">
              <h3 className="text-xl font-semibold">{job.org}</h3>
              <p className="mt-1 font-semibold text-foreground">{job.position}</p>
              <p className="mt-1 text-muted">{job.division} · {job.location} · {job.period}</p>
              <div className="mt-6 max-w-3xl space-y-3 leading-relaxed text-muted">
                {job.overview.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {job.groups.map((g) => (
                  <section key={g.title} className="panel p-6">
                    <h4 className="mb-4 text-lg font-semibold">{g.title}</h4>
                    <BulletList items={g.items} />
                  </section>
                ))}
              </div>
              <div className="mt-8 max-w-3xl">
                <h4 className="text-lg font-semibold">Key Learning</h4>
                <p className="mt-2 leading-relaxed text-muted">{job.learning}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="education" className="scroll-mt-20 border-t border-line pt-12">
          <Heading>Education</Heading>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {education.map((e) => (
              <article key={e.org} className="panel p-6 md:p-8">
                <h3 className="text-xl font-semibold leading-snug">{e.org}</h3>
                <p className="mt-2 font-semibold text-foreground">{e.degree}</p>
                <p className="mt-1 text-muted">
                  {[e.department, e.period, e.score].filter(Boolean).join(" · ")}
                </p>
                {e.text && <p className="mt-5 leading-relaxed text-muted">{e.text}</p>}
                {e.interests && (
                  <>
                    <h4 className="mb-3 mt-6 font-semibold">Academic Interests</h4>
                    <BulletList items={e.interests} className="grid gap-x-6 sm:grid-cols-2 sm:gap-y-2.5 sm:space-y-0" />
                  </>
                )}
                {e.project && (
                  <>
                    <h4 className="mt-6 font-semibold">Undergraduate Final Year Project</h4>
                    <p className="mt-2 leading-relaxed">{e.project.title}</p>
                    <p className="mt-3 leading-relaxed text-muted">{e.project.text}</p>
                    <Link href={`/projects/${e.project.slug}`} className="btn btn-outline mt-5">
                      View project
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
