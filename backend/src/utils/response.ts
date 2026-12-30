import type { Response } from "express";
import type { FieldError } from "./AppError.js";

export function sendSuccess<T>(
  res: Response,
  data: T,
  message = "Success",
  statusCode = 200
) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function sendError(
  res: Response,
  statusCode: number,
  code: string,
  message: string,
  errors?: FieldError[]
) {
  return res.status(statusCode).json({
    success: false,
    code,
    message,
    ...(errors && errors.length > 0 ? { errors } : {}),
  });
}
