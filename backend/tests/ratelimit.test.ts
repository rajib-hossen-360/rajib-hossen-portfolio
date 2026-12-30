import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { env } from "../src/config/env.js";
import { pgPool, prisma } from "../src/config/prisma.js";

const app = createApp();
const createdIds: string[] = [];

afterAll(async () => {
  if (createdIds.length > 0) {
    await prisma.contactMessage.deleteMany({
      where: { id: { in: createdIds } },
    });
  }
  await prisma.$disconnect();
  await pgPool.end();
});

describe("Contact endpoint rate limiting", () => {
  it("enforces HTTP 429 after exceeding CONTACT_RATE_LIMIT_MAX", async () => {
    const uniqueIp = "203.0.113.42";
    for (let i = 0; i < env.CONTACT_RATE_LIMIT_MAX; i += 1) {
      const res = await request(app)
        .post("/api/contact")
        .set("X-Forwarded-For", uniqueIp)
        .send({
          name: "Rate Limit Test",
          email: "ratelimit@example.com",
          subject: `Test message ${i + 1}`,
          message: "Verifying express-rate-limit enforcement on /api/contact.",
        });
      expect(res.status).toBe(201);
      if (res.body?.data?.id) {
        createdIds.push(res.body.data.id);
      }
    }

    const blockedRes = await request(app)
      .post("/api/contact")
      .set("X-Forwarded-For", uniqueIp)
      .send({
        name: "Rate Limit Test",
        email: "ratelimit@example.com",
        subject: "Blocked message",
        message: "This request exceeds the configured rate limit threshold.",
      });

    expect(blockedRes.status).toBe(429);
    expect(blockedRes.body.success).toBe(false);
    expect(blockedRes.body.code).toBe("RATE_LIMITED");
  });
});
