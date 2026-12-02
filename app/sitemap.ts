import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { experienceProfileItems } from "@/content/experience-details";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const routes = ["", "/projects", "/experience", "/about", "/contact"];
  return [
    ...routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...experienceProfileItems.map(({ id }) => ({ url: `${base}/experience/${id}` })),
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: new Date() })),
  ];
}
