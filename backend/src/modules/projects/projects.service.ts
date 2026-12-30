import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/AppError.js";
import type { ListProjectsQuery } from "./projects.schemas.js";

export async function listProjects(query: ListProjectsQuery) {
  return prisma.project.findMany({
    where: {
      ...(query.featured !== undefined ? { featured: query.featured } : {}),
      ...(query.category ? { category: query.category } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: {
      engineeringNotes: {
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          issueNumber: true,
          title: true,
          slug: true,
          category: true,
        },
      },
    },
  });
}

export async function getProjectBySlug(slug: string) {
  const project = await prisma.project.findUnique({
    where: { slug },
    include: {
      engineeringNotes: {
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          issueNumber: true,
          title: true,
          slug: true,
          category: true,
          summary: true,
        },
      },
    },
  });

  if (!project) {
    throw new AppError(404, "PROJECT_NOT_FOUND", `Project "${slug}" was not found`);
  }

  return project;
}
