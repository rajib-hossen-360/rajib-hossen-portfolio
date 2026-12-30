import { Router } from "express";
import { prisma } from "../../config/prisma.js";
import { sendError, sendSuccess } from "../../utils/response.js";

export const healthRouter = Router();

healthRouter.get("/", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return sendSuccess(
      res,
      {
        status: "ok",
        service: "rajib-portfolio-backend",
        database: "connected",
        timestamp: new Date().toISOString(),
      },
      "Service is healthy"
    );
  } catch {
    return sendError(
      res,
      503,
      "DATABASE_UNAVAILABLE",
      "Database health check failed"
    );
  }
});
