import Certifications from "@/components/Certifications";
import { Heading, PageHeader } from "@/components/ui";
import { site, skills } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Skills and Certifications",
  `${site.name}'s technical skills in ANSYS Fluent, MATLAB, SolidWorks, Python and Primavera P6, with certifications.`,
  "/skills"
);

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="Skills and Certifications" />
      <div className="container-x space-y-16 py-14">
        <section>
          <Heading>Technical Skills</Heading>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {skills.map((group) => (
              <section key={group.title} className="panel p-6 md:p-8">
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <ul className="mt-4 divide-y divide-line">
                  {group.items.map((s) => (
                    <li key={s.name} className="py-3">
                      <span className="font-semibold">{s.name}</span>
                      {s.note && <span className="block text-sm text-muted">{s.note}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
        <section id="certifications" className="scroll-mt-20 border-t border-line pt-12">
          <Heading className="mb-8">Continuous Learning and Professional Development</Heading>
          <Certifications />
        </section>
      </div>
    </>
  );
}
