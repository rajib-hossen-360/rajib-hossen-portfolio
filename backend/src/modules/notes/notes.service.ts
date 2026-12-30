import { prisma } from "../../config/prisma.js";

export async function listEngineeringNotes() {
  return prisma.engineeringNote.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    include: {
      project: {
        select: {
          id: true,
          title: true,
          slug: true,
          indexCode: true,
        },
      },
    },
  });
}
