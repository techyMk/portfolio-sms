import ProjectCard from "@/components/ProjectCard";
import { PageHeader } from "@/components/ui";
import { projects, site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Projects",
  `Projects by ${site.name}: vortex merging CFD, LD Converter replacement at Tata Steel, and Li-ion battery cooling.`,
  "/projects"
);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects">
        <p>Academic and industrial work in fluid dynamics, thermal engineering and project execution.</p>
      </PageHeader>
      <ul className="container-x grid gap-5 py-14 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug} className="md:last:odd:col-span-2"><ProjectCard project={p} as="h2" /></li>
        ))}
      </ul>
    </>
  );
}
