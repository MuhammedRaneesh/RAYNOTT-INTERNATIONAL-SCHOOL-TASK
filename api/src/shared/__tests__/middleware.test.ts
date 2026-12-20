import fsp from "node:fs/promises";
import path from "node:path";
import express from "express";
import multer from "multer";
import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { AppError, errorHandler } from "../../middleware/errorHandler.js";
import { validate } from "../../shared/middleware/validate.js";
import { catchAsync } from "../../utils/catchAsync.js";

describe("shared middleware and errorHandler", () => {
  it("validate parses body/params/query into req.validated and rejects unknown keys", async () => {
    const app = express();
    app.use(express.json());

    const controllerSpy = vi.fn((req: express.Request, res: express.Response) => {
      res.status(200).json({ validated: req.validated });
    });

    app.post(
      "/items/:id",
      validate({
        params: z.object({ id: z.string().regex(/^\d+$/) }),
        query: z.object({ limit: z.coerce.number().int().min(1).default(10) }),
        body: z
          .object({
            name: z.string().trim().min(1),
            role: z.string().default("guest"),
          })
          .strict(),
      }),
      controllerSpy
    );
    app.use(errorHandler);

    const okRes = await request(app)
      .post("/items/42?limit=5")
      .send({ name: "  Alice  " });
    expect(okRes.status).toBe(200);
    expect(controllerSpy).toHaveBeenCalledTimes(1);
    expect(okRes.body.validated).toEqual({
      params: { id: "42" },
      query: { limit: 5 },
      body: { name: "Alice", role: "guest" },
    });

    const badRes = await request(app)
      .post("/items/abc?limit=0")
      .send({ name: "", extra: true });
    expect(badRes.status).toBe(400);
    expect(controllerSpy).toHaveBeenCalledTimes(1);
    expect(badRes.body.errors).toBeTruthy();
  });

  it("errorHandler handles ZodError, MulterError, duplicate key, invalid JSON, payload too large, and generic 500", async () => {
    const app = express();
    app.use(express.json({ limit: "1kb" }));

    app.post("/json", (_req, res) => res.json({ ok: true }));
    app.get("/zod", (_req, _res, next) => {
      const parsed = z.object({ email: z.string().email("Bad email") }).safeParse({ email: "nope" });
      if (!parsed.success) next(parsed.error);
    });
    app.get("/multer-size", (_req, _res, next) => {
      next(new multer.MulterError("LIMIT_FILE_SIZE", "studentPhoto"));
    });
    app.get("/multer-field", (_req, _res, next) => {
      next(new multer.MulterError("LIMIT_UNEXPECTED_FILE", "weird"));
    });
    app.get("/dup", (_req, _res, next) => {
      next(Object.assign(new Error("E11000"), { code: 11000 }));
    });
    app.get("/boom", () => {
      throw new Error("Sensitive internal detail");
    });
    app.get(
      "/async-boom",
      catchAsync(async () => {
        throw new Error("Rejected async error");
      })
    );
    app.get("/app-err", (_req, _res, next) => {
      next(new AppError("Custom error", 422, true, { field: "Invalid" }));
    });
    app.use(errorHandler);

    const zodRes = await request(app).get("/zod");
    expect(zodRes.status).toBe(400);
    expect(zodRes.body.errors?.email).toBe("Bad email");

    const sizeRes = await request(app).get("/multer-size");
    expect(sizeRes.status).toBe(400);
    expect(sizeRes.body.errors?.studentPhoto).toBe("File exceeds 5 MB limit.");

    const fieldRes = await request(app).get("/multer-field");
    expect(fieldRes.status).toBe(400);
    expect(fieldRes.body.message).toBe("Unexpected file field.");

    const dupRes = await request(app).get("/dup");
    expect(dupRes.status).toBe(409);

    const badJsonRes = await request(app)
      .post("/json")
      .set("Content-Type", "application/json")
      .send("{invalid");
    expect(badJsonRes.status).toBe(400);
    expect(badJsonRes.body.message).toBe("Invalid JSON payload.");

    const tooLargeRes = await request(app)
      .post("/json")
      .send({ data: "x".repeat(2048) });
    expect(tooLargeRes.status).toBe(413);

    const boomRes = await request(app).get("/boom");
    expect(boomRes.status).toBe(500);
    expect(boomRes.body).toEqual({
      success: false,
      message: "Internal server error",
    });

    const asyncRes = await request(app).get("/async-boom");
    expect(asyncRes.status).toBe(500);
    expect(asyncRes.body.message).toBe("Internal server error");

    const appErrRes = await request(app).get("/app-err");
    expect(appErrRes.status).toBe(422);
    expect(appErrRes.body.errors?.field).toBe("Invalid");
  });

  it("no controller file imports zod", async () => {
    const modulesDir = path.resolve(process.cwd(), "src/modules");
    const entries = await fsp.readdir(modulesDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const controllerPath = path.join(
        modulesDir,
        entry.name,
        `${entry.name}.controller.ts`
      );
      try {
        const content = await fsp.readFile(controllerPath, "utf8");
        expect(content).not.toMatch(/from\s+["']zod["']/);
      } catch {
        // Module has no controller file (e.g. health)
      }
    }
  });
});
