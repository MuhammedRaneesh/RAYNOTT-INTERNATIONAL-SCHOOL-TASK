import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import type { Db, MongoClient } from "mongodb";
import { AppError } from "../middleware/errorHandler.js";
import type { UserRole } from "../types/auth.types.js";

const DEFAULT_ROLE: UserRole = "parent";

export function createAuth(db: Db, client?: MongoClient) {
  const secret = process.env.BETTER_AUTH_SECRET;
  const baseURL = process.env.BETTER_AUTH_URL ?? `http://localhost:${process.env.PORT ?? 5000}`;
  const clientUrl = process.env.CLIENT_URL ?? "http://localhost:3000";
  const useTransactions = process.env.MONGO_TRANSACTIONS === "true";

  if (!secret) {
    throw new Error(
      "Missing BETTER_AUTH_SECRET environment variable. Add BETTER_AUTH_SECRET to api/.env before starting the server."
    );
  }

  return betterAuth({
    database: mongodbAdapter(db, {
      client,
      transaction: useTransactions,
    }),
    secret,
    baseURL,
    trustedOrigins: [clientUrl],
    emailAndPassword: {
      enabled: true,
    },
    user: {
      additionalFields: {
        role: {
          type: "string",
          required: true,
          defaultValue: DEFAULT_ROLE,
          input: false,
        },
        identifier: {
          type: "string",
          required: false,
          input: false,
        },
        phone: {
          type: "string",
          required: false,
          input: true,
        },
      },
    },
  });
}

export type AuthInstance = ReturnType<typeof createAuth>;

let authInstance: AuthInstance | null = null;

export function initAuth(db: Db, client?: MongoClient): AuthInstance {
  authInstance = createAuth(db, client);
  return authInstance;
}

export function getAuth(): AuthInstance {
  if (!authInstance) {
    throw new AppError("Authentication service is not initialized yet.", 503);
  }
  return authInstance;
}
