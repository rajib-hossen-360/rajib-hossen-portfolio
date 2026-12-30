import { z } from "zod";

export const projectSlugParamsSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Project slug is required")
    .max(120, "Project slug is too long")
    .regex(/^[a-z0-9-]+$/, "Project slug contains invalid characters"),
});

export const listProjectsQuerySchema = z.object({
  featured: z
    .enum(["true", "false"])
    .optional()
    .transform((val) => (val === undefined ? undefined : val === "true")),
  category: z.string().trim().max(80).optional(),
});

export type ListProjectsQuery = z.infer<typeof listProjectsQuerySchema>;
