import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { getClientUrl, getTrustProxy } from "./config/env.js";
import { getAuth } from "./lib/auth.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { createApiRouter } from "./routes.js";
import { catchAsync } from "./utils/catchAsync.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", getTrustProxy());
  app.use(helmet());

  if (process.env.NODE_ENV !== "test") {
    app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
  }

  app.use(
    cors({
      origin: getClientUrl(),
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );

  // Better Auth handler MUST be mounted before express.json() so it can read the raw request body.
  app.all(
    "/api/auth/*splat",
    catchAsync(async (req, res) => {
      await toNodeHandler(getAuth())(req, res);
    })
  );

  app.use(express.json({ limit: "100kb" }));
  app.use(express.urlencoded({ extended: true, limit: "100kb" }));

  app.use("/api", createApiRouter());

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

const app = createApp();

export default app;
