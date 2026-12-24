import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BulletList, PageHeader } from "@/components/ui";
import { projects } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? pageMeta(project.title, project.overview, `/projects/${slug}`) : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article>
      <PageHeader title={project.title}>
        <p>{project.overview}</p>
      </PageHeader>
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="space-y-10">
            {project.sections.map((s) => (
              <section key={s.title}>
                <h2 className="mb-4 text-2xl font-semibold">{s.title}</h2>
                {s.text && <p className="leading-relaxed text-muted">{s.text}</p>}
                {s.items && <BulletList items={s.items} />}
              </section>
            ))}
          </div>
          <div>
            <figure>
              <div className="dots relative aspect-[4/3] overflow-hidden rounded-3xl border border-line">
                <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{project.imageNote}</figcaption>
            </figure>
            <dl className="mt-8 space-y-5 border-t border-line pt-6">
              <div>
                <dt className="font-semibold">Category</dt>
                <dd className="mt-1 text-muted">{project.category.join(", ")}</dd>
              </div>
              <div>
                <dt className="font-semibold">Status</dt>
                <dd className="mt-1 text-muted">{project.status}</dd>
              </div>
            </dl>
          </div>
        </div>
        <Link href="/projects" className="btn btn-outline mt-12">
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>
      </div>
    </article>
  );
}
