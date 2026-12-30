import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { sendSuccess } from "../../utils/response.js";
import {
  listProjectsQuerySchema,
  projectSlugParamsSchema,
  type ListProjectsQuery,
} from "./projects.schemas.js";
import { getProjectBySlug, listProjects } from "./projects.service.js";

export const projectsRouter = Router();

projectsRouter.get(
  "/",
  validate({ query: listProjectsQuerySchema }),
  async (_req, res) => {
    const query = (res.locals.validatedQuery ?? {}) as ListProjectsQuery;
    const projects = await listProjects(query);
    return sendSuccess(res, projects, "Projects retrieved successfully");
  }
);

projectsRouter.get(
  "/:slug",
  validate({ params: projectSlugParamsSchema }),
  async (req, res) => {
    const slug = String(req.params.slug ?? "");
    const project = await getProjectBySlug(slug);
    return sendSuccess(res, project, "Project retrieved successfully");
  }
);
