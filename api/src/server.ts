import "dotenv/config";
import type { Server } from "node:http";
import app from "./app.js";
import { connectDB, disconnectDB, getDb, getMongoClient } from "./config/db.js";
import { initAuth } from "./lib/auth.js";
import { cleanupStaleTempUploads } from "./modules/admissions/admissions.upload.js";

const PORT = Number(process.env.PORT) || 5000;

let server: Server | undefined;

async function startServer(): Promise<void> {
  await cleanupStaleTempUploads();
  await connectDB();
  initAuth(getDb(), getMongoClient());

  server = app.listen(PORT, () => {
    console.log(`API server running on http://localhost:${PORT}`);
  });
}

async function shutdown(signal: string): Promise<void> {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);

  if (server) {
    await new Promise<void>((resolve) => {
      server?.close(() => resolve());
    });
  }

  await disconnectDB();
  process.exit(0);
}

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

startServer().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to start server: ${message}`);
  process.exit(1);
});
