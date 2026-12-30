import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { env } from "./env.js";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  pgPool?: Pool;
};

const isLocalDatabase =
  env.DATABASE_URL.includes("localhost") ||
  env.DATABASE_URL.includes("127.0.0.1");

const pool =
  globalForPrisma.pgPool ??
  new Pool({
    connectionString: env.DATABASE_URL,
    max: 10,
    ssl:
      !isLocalDatabase && !env.DATABASE_URL.includes("sslmode=")
        ? { rejectUnauthorized: false }
        : undefined,
  });

const adapter = new PrismaPg(pool);

export const pgPool = pool;
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

globalForPrisma.pgPool = pgPool;
globalForPrisma.prisma = prisma;
