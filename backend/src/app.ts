import cors from "cors";
import express from "express";
import * as helmetPkg from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { blogsRouter } from "./modules/blogs/blogs.routes.js";
import { contactRouter } from "./modules/contact/contact.routes.js";
import { healthRouter } from "./modules/health/health.routes.js";
import { notesRouter } from "./modules/notes/notes.routes.js";
import { projectsRouter } from "./modules/projects/projects.routes.js";
import { AppError } from "./utils/AppError.js";
import { sendSuccess } from "./utils/response.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);

  const helmetMiddleware = (
    typeof helmetPkg === "function"
      ? helmetPkg
      : (helmetPkg as unknown as { default: () => express.RequestHandler })
          .default
  ) as () => express.RequestHandler;

  app.use(helmetMiddleware());

  const allowedOrigins = env.CORS_ORIGIN.split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        const normalized = origin.replace(/\/+$/, "");
        if (allowedOrigins.includes(normalized)) {
          callback(null, true);
          return;
        }
        if (
          env.NODE_ENV !== "production" &&
          /^http:\/\/(localhost|127\.0\.0\.1):3\d{3}$/.test(normalized)
        ) {
          callback(null, true);
          return;
        }
        callback(
          new AppError(403, "CORS_FORBIDDEN", "Origin is not allowed by CORS policy")
        );
      },
      methods: ["GET", "POST", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Accept"],
    })
  );

  app.use(express.json({ limit: "256kb" }));

  if (env.NODE_ENV !== "test") {
    app.use(morgan("dev"));
  }

  app.get("/", (_req, res) => {
    return sendSuccess(
      res,
      {
        name: "Rajib Hossen Portfolio API",
        endpoints: [
          "GET /api/health",
          "GET /api/projects",
          "GET /api/projects/:slug",
          "GET /api/blogs",
          "GET /api/blogs/:slug",
          "GET /api/notes",
          "POST /api/contact",
        ],
      },
      "Portfolio API running"
    );
  });

  app.use("/api/health", healthRouter);
  app.use("/api/projects", projectsRouter);
  app.use("/api/blogs", blogsRouter);
  app.use("/api/notes", notesRouter);
  app.use("/api/contact", contactRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
