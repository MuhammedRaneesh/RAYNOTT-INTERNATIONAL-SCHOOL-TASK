import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const sameSiteEnum = z.enum(["lax", "strict", "none"]);

const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    PORT: z.coerce.number().int().positive().default(5000),
    MONGO_URL: z.string().min(1, "MONGO_URL is required"),
    FRONTEND_ORIGIN: z
      .string()
      .url("FRONTEND_ORIGIN must be a valid URL (e.g. http://localhost:3000)")
      .transform((val) => val.replace(/\/$/, "")),
    JWT_ACCESS_SECRET: z
      .string()
      .min(32, "JWT_ACCESS_SECRET must be at least 32 characters"),
    JWT_REFRESH_SECRET: z
      .string()
      .min(32, "JWT_REFRESH_SECRET must be at least 32 characters"),
    JWT_ACCESS_EXPIRES_IN: z.string().min(1).default("15m"),
    JWT_REFRESH_EXPIRES_IN: z.string().min(1).default("7d"),
    COOKIE_SAMESITE: sameSiteEnum.optional(),
    COOKIE_SECURE: z
      .enum(["true", "false"])
      .optional()
      .transform((v) => (v === undefined ? undefined : v === "true")),
    COOKIE_DOMAIN: z
      .string()
      .optional()
      .transform((v) => (v && v.trim().length > 0 ? v.trim() : undefined)),
    BCRYPT_ROUNDS: z.coerce.number().int().min(10).max(15).default(12),
  })
  .superRefine((data, ctx) => {
    const isProd = data.NODE_ENV === "production";
    const sameSite = data.COOKIE_SAMESITE ?? (isProd ? "none" : "lax");
    const secure = isProd ? true : (data.COOKIE_SECURE ?? false);

    if (sameSite === "none" && !secure) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["COOKIE_SECURE"],
        message: "COOKIE_SECURE must be true when COOKIE_SAMESITE=none",
      });
    }

    if (data.JWT_ACCESS_SECRET === data.JWT_REFRESH_SECRET) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["JWT_REFRESH_SECRET"],
        message: "JWT_REFRESH_SECRET must be different from JWT_ACCESS_SECRET",
      });
    }
  });

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  console.error(`Environment validation failed:\n${details}`);
  process.exit(1);
}

const isProduction = parsed.data.NODE_ENV === "production";
const cookieSameSite = parsed.data.COOKIE_SAMESITE ?? (isProduction ? "none" : "lax");
const cookieSecure = isProduction ? true : (parsed.data.COOKIE_SECURE ?? false);

export const env = {
  nodeEnv: parsed.data.NODE_ENV,
  isProduction,
  port: parsed.data.PORT,
  mongoUrl: parsed.data.MONGO_URL,
  frontendOrigin: parsed.data.FRONTEND_ORIGIN,
  jwtAccessSecret: parsed.data.JWT_ACCESS_SECRET,
  jwtRefreshSecret: parsed.data.JWT_REFRESH_SECRET,
  jwtAccessExpiresIn: parsed.data.JWT_ACCESS_EXPIRES_IN,
  jwtRefreshExpiresIn: parsed.data.JWT_REFRESH_EXPIRES_IN,
  cookieSameSite,
  cookieSecure,
  cookieDomain: parsed.data.COOKIE_DOMAIN,
  bcryptRounds: parsed.data.BCRYPT_ROUNDS,
} as const;
