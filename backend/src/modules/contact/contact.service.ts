import { prisma } from "../../config/prisma.js";
import type { CreateContactInput } from "./contact.schemas.js";

export async function createContactMessage(input: CreateContactInput) {
  return prisma.contactMessage.create({
    data: {
      name: input.name,
      email: input.email.toLowerCase(),
      subject: input.subject,
      message: input.message,
    },
    select: {
      id: true,
      name: true,
      email: true,
      subject: true,
      message: true,
      createdAt: true,
    },
  });
}
