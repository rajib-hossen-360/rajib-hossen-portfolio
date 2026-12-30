import type { MetadataRoute } from "next";
import { getBlogs, getProjects } from "@/lib/api";
import { getLocalAssetStatus } from "@/lib/assets";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/+$/, "");
  const assets = getLocalAssetStatus();

  const staticPaths = [
    "",
    "/about",
    "/skills",
    "/projects",
    "/blog",
    "/engineering-notes",
    ...(assets.hasVideoResume ? ["/video-resume"] : []),
    "/contact",
  ];

  const staticRoutes = staticPaths.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const [{ data: projects }, { data: blogs }] = await Promise.all([
    getProjects(),
    getBlogs(),
  ]);

  const projectRoutes = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: new Date(project.updatedAt),
  }));

  const blogRoutes = blogs.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
