import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project, as: Tag = "h3" }: { project: Project; as?: "h2" | "h3" }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="dots group relative flex h-[22rem] items-end overflow-hidden rounded-3xl border border-line bg-surface md:h-[27rem]"
    >
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(min-width: 768px) 700px, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent to-75%" />
      <div className="relative z-10 flex w-full items-end justify-between gap-4 p-6 md:p-8">
        <div>
          <Tag className="text-balance text-xl font-medium leading-snug md:text-2xl">{project.title}</Tag>
          <p className="mt-2 text-sm text-[#d0d0d0]">{project.category.join(" · ")}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
