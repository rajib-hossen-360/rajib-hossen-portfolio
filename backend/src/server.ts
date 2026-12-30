import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { pgPool, prisma } from "./config/prisma.js";

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`Portfolio backend running on http://localhost:${env.PORT}`);
});

const shutdown = (signal: string) => {
  console.log(`Received ${signal}. Closing HTTP server and database pool...`);
  server.close(async () => {
    await prisma.$disconnect();
    await pgPool.end();
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
