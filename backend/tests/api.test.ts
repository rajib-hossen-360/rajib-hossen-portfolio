import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";
import { pgPool, prisma } from "../src/config/prisma.js";

const app = createApp();
const createdContactIds: string[] = [];

afterAll(async () => {
  if (createdContactIds.length > 0) {
    await prisma.contactMessage.deleteMany({
      where: { id: { in: createdContactIds } },
    });
  }
  await prisma.$disconnect();
  await pgPool.end();
});

describe("Portfolio Backend API", () => {
  it("GET /api/health confirms PostgreSQL connectivity", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe("ok");
    expect(res.body.data.database).toBe("connected");
  });

  it("GET /api/projects returns seeded verified projects", async () => {
    const res = await request(app).get("/api/projects");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(4);
    const slugs = res.body.data.map((p: { slug: string }) => p.slug);
    expect(slugs).toContain("eventhive-api");
    expect(slugs).toContain("student-management-system");
    expect(slugs).toContain("frametech");
    expect(slugs).toContain("hero-io");
  });

  it("GET /api/projects?featured=true filters featured projects", async () => {
    const res = await request(app).get("/api/projects?featured=true");
    expect(res.status).toBe(200);
    expect(res.body.data.every((p: { featured: boolean }) => p.featured)).toBe(true);
  });

  it("GET /api/projects/:slug returns full project details and handles missing slug", async () => {
    const okRes = await request(app).get("/api/projects/eventhive-api");
    expect(okRes.status).toBe(200);
    expect(okRes.body.data.title).toBe("EventHive API");
    expect(Array.isArray(okRes.body.data.technologies)).toBe(true);

    const notFoundRes = await request(app).get("/api/projects/non-existent-slug");
    expect(notFoundRes.status).toBe(404);
    expect(notFoundRes.body.success).toBe(false);
  });

  it("GET /api/blogs and GET /api/blogs/:slug return published articles", async () => {
    const listRes = await request(app).get("/api/blogs");
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.length).toBeGreaterThanOrEqual(2);

    const slug = listRes.body.data[0].slug;
    const detailRes = await request(app).get(`/api/blogs/${slug}`);
    expect(detailRes.status).toBe(200);
    expect(detailRes.body.data.slug).toBe(slug);
    expect(detailRes.body.data.content.length).toBeGreaterThan(200);

    const missingRes = await request(app).get("/api/blogs/missing-post");
    expect(missingRes.status).toBe(404);
  });

  it("GET /api/notes returns engineering notes linked to projects", async () => {
    const res = await request(app).get("/api/notes");
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(4);
    expect(res.body.data[0].issueNumber).toBeTruthy();
  });

  it("POST /api/contact validates inputs and persists messages in PostgreSQL", async () => {
    const invalidRes = await request(app).post("/api/contact").send({
      name: "A",
      email: "bad-email",
      subject: "Hi",
      message: "Short",
    });
    expect(invalidRes.status).toBe(400);
    expect(invalidRes.body.success).toBe(false);
    expect(Array.isArray(invalidRes.body.errors)).toBe(true);

    const validPayload = {
      name: "Vitest Reviewer",
      email: "reviewer@example.com",
      subject: "Automated verification test",
      message: "Testing end-to-end PostgreSQL contact persistence.",
    };
    const okRes = await request(app).post("/api/contact").send(validPayload);
    expect(okRes.status).toBe(201);
    expect(okRes.body.success).toBe(true);
    expect(okRes.body.data.id).toBeTruthy();

    createdContactIds.push(okRes.body.data.id);

    const dbRow = await prisma.contactMessage.findUnique({
      where: { id: okRes.body.data.id },
    });
    expect(dbRow).not.toBeNull();
    expect(dbRow?.subject).toBe(validPayload.subject);
  });
});
