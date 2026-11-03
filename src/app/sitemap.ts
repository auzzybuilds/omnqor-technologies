import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { listPublicProjects } from "@/lib/store/local-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await listPublicProjects();
  const staticRoutes = [
    "",
    "/about",
    "/ecosystem",
    "/projects",
    "/build",
    "/careers",
    "/contact",
  ].map((path) => ({
    url: absoluteUrl(path || "/"),
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const projectRoutes = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: new Date(project.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes];
}
