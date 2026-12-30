import { Router } from "express";
import { contactRateLimiter } from "../../middleware/rateLimit.js";
import { validate } from "../../middleware/validate.js";
import { sendSuccess } from "../../utils/response.js";
import {
  createContactSchema,
  type CreateContactInput,
} from "./contact.schemas.js";
import { createContactMessage } from "./contact.service.js";

export const contactRouter = Router();

contactRouter.post(
  "/",
  contactRateLimiter,
  validate({ body: createContactSchema }),
  async (req, res) => {
    const input = req.body as CreateContactInput;
    const saved = await createContactMessage(input);
    return sendSuccess(
      res,
      saved,
      "Message received and saved successfully",
      201
    );
  }
);
