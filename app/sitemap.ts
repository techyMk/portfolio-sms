import type { MetadataRoute } from "next";
import { nav, projects, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map((n) => ({ url: n.href === "/" ? site.url : site.url + n.href })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
  ];
}
