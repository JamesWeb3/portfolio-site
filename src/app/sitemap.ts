import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { PROJECTS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/writing` },
    ...ARTICLES.map((a) => ({
      url: `${SITE_URL}/writing/${a.slug}`,
      lastModified: a.date,
    })),
    { url: `${SITE_URL}/talks` },
    ...PROJECTS.map((p) => ({ url: `${SITE_URL}/${p.slug}` })),
  ];
}
