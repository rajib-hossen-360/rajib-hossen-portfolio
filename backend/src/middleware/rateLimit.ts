import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

export const contactRateLimiter = rateLimit({
  windowMs: env.CONTACT_RATE_LIMIT_WINDOW_MS,
  limit: env.CONTACT_RATE_LIMIT_MAX,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (_req, res) => {
    return res.status(429).json({
      success: false,
      code: "RATE_LIMITED",
      message:
        "Too many contact submissions from this address. Please wait a few minutes before trying again.",
    });
  },
});
