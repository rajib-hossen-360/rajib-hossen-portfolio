import { z } from "zod";

export const blogSlugParamsSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Blog slug is required")
    .max(160, "Blog slug is too long")
    .regex(/^[a-z0-9-]+$/, "Blog slug contains invalid characters"),
});
