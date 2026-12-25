import type { MetadataRoute } from "next";
import { SITE_URL as BASE_URL } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PROJECTS.map((p) => ({
      url: `${BASE_URL}/projects/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.9,
    })),
    {
      url: `${BASE_URL}/links`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
