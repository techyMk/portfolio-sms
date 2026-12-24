import type { Metadata } from "next";
import { site } from "@/lib/data";

/** Per-page metadata with its own canonical URL and social card text. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: "/opengraph-image",
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: "/opengraph-image",
    },
  };
}
