import { Router } from "express";
import { validate } from "../../middleware/validate.js";
import { sendSuccess } from "../../utils/response.js";
import { blogSlugParamsSchema } from "./blogs.schemas.js";
import { getBlogBySlug, listBlogs } from "./blogs.service.js";

export const blogsRouter = Router();

blogsRouter.get("/", async (_req, res) => {
  const posts = await listBlogs();
  return sendSuccess(res, posts, "Blog posts retrieved successfully");
});

blogsRouter.get(
  "/:slug",
  validate({ params: blogSlugParamsSchema }),
  async (req, res) => {
    const slug = String(req.params.slug ?? "");
    const post = await getBlogBySlug(slug);
    return sendSuccess(res, post, "Blog post retrieved successfully");
  }
);
