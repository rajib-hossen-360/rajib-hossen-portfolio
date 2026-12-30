import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";
import { AppError } from "../utils/AppError.js";

interface ValidationTargets {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
}

export function validate(schemas: ValidationTargets) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        const errors = result.error.issues.map((issue) => ({
          field: issue.path.join(".") || "params",
          message: issue.message,
        }));
        return next(
          new AppError(400, "VALIDATION_ERROR", "Invalid route parameters", errors)
        );
      }
      req.params = result.data as Record<string, string>;
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        const errors = result.error.issues.map((issue) => ({
          field: issue.path.join(".") || "query",
          message: issue.message,
        }));
        return next(
          new AppError(400, "VALIDATION_ERROR", "Invalid query parameters", errors)
        );
      }
      res.locals.validatedQuery = result.data;
    }

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body ?? {});
      if (!result.success) {
        const errors = result.error.issues.map((issue) => ({
          field: issue.path.join(".") || "body",
          message: issue.message,
        }));
        return next(
          new AppError(400, "VALIDATION_ERROR", "Validation failed", errors)
        );
      }
      req.body = result.data;
    }

    return next();
  };
}
