import { Router } from "express";
import { sendSuccess } from "../../utils/response.js";
import { listEngineeringNotes } from "./notes.service.js";

export const notesRouter = Router();

notesRouter.get("/", async (_req, res) => {
  const notes = await listEngineeringNotes();
  return sendSuccess(res, notes, "Engineering notes retrieved successfully");
});
