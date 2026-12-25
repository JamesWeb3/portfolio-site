import type { Metadata } from "next";
import { PROJECTS } from "@/lib/site";

/** Title, description and canonical for one case study. */
export function projectMetadata(slug: string): Metadata {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  const title = `${project.title} | James Oldham`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title,
      description: project.description,
      url: `/${slug}`,
      type: "article",
      images: [project.image ?? "/avatar.jpeg"],
    },
  };
}
