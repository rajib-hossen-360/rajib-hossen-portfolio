import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { sendError } from "../utils/response.js";

export function notFoundHandler(_req: Request, res: Response) {
  return sendError(res, 404, "NOT_FOUND", "Requested API endpoint not found");
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return sendError(res, err.statusCode, err.code, err.message, err.errors);
  }

  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field: issue.path.join(".") || "input",
      message: issue.message,
    }));
    return sendError(res, 400, "VALIDATION_ERROR", "Validation failed", errors);
  }

  if (
    err instanceof SyntaxError &&
    "status" in err &&
    (err as { status?: number }).status === 400
  ) {
    return sendError(res, 400, "INVALID_JSON", "Malformed JSON request body");
  }

  if (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    typeof (err as { code?: unknown }).code === "string"
  ) {
    const prismaCode = (err as { code: string }).code;
    if (prismaCode === "P2002") {
      return sendError(res, 409, "CONFLICT", "Record already exists");
    }
    if (prismaCode === "P2025") {
      return sendError(res, 404, "NOT_FOUND", "Record not found");
    }
  }

  if (env.NODE_ENV !== "test") {
    console.error("Unhandled backend error:", err);
  }

  return sendError(
    res,
    500,
    "INTERNAL_ERROR",
    "An unexpected server error occurred"
  );
}
