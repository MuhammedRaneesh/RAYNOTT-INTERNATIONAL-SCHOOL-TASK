import fsp from "node:fs/promises";
import path from "node:path";
import request from "supertest";
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { createApp } from "../../../app.js";
import {
  clearTestDatabase,
  FAKE_PNG_BUFFER,
  makeValidApplicationPayload,
  OVERSIZED_BUFFER,
  setupTestEnv,
  teardownTestEnv,
  VALID_JPEG_BUFFER,
  VALID_PDF_BUFFER,
  VALID_PNG_BUFFER,
} from "../../../test/testUtils.js";
import {
  DUPLICATE_APPLICATION_MESSAGE,
  FILE_VALIDATION_MESSAGES,
  STATUS_NOT_FOUND_MESSAGE,
} from "../admissions.constants.js";
import { ApplicationModel } from "../admissions.schema.js";

let uploadDir = "";
let app = createApp();

async function listFilesRecursive(dir: string): Promise<string[]> {
  try {
    const entries = await fsp.readdir(dir, { withFileTypes: true });
    const results: string[] = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...(await listFilesRecursive(full)));
      } else {
        results.push(full);
      }
    }
    return results;
  } catch {
    return [];
  }
}

function attachRequiredFiles(req: request.Test): request.Test {
  return req
    .attach("studentPhoto", VALID_JPEG_BUFFER, {
      filename: "photo.jpg",
      contentType: "image/jpeg",
    })
    .attach("birthCertificate", VALID_PDF_BUFFER, {
      filename: "birth.pdf",
      contentType: "application/pdf",
    })
    .attach("parentIdProof", VALID_PNG_BUFFER, {
      filename: "parent-id.png",
      contentType: "image/png",
    })
    .attach("addressProof", VALID_PDF_BUFFER, {
      filename: "address.pdf",
      contentType: "application/pdf",
    });
}

describe("admissions integration", () => {
  beforeAll(async () => {
    const env = await setupTestEnv();
    uploadDir = env.uploadDir;
    app = createApp();
  });

  beforeEach(async () => {
    await clearTestDatabase();
    await fsp.rm(uploadDir, { recursive: true, force: true });
    await fsp.mkdir(path.join(uploadDir, "tmp"), { recursive: true });
  });

  afterAll(async () => {
    await teardownTestEnv();
  });

  it("GET /api/health returns 200", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.database).toBe("connected");
  });

  it("1. accepts valid application with all 6 files and stores them under reference folder", async () => {
    const req = attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload({ documents: [{ fake: true }] })))
    )
      .attach("transferCertificate", VALID_PDF_BUFFER, {
        filename: "tc.pdf",
        contentType: "application/pdf",
      })
      .attach("academicRecords", VALID_PDF_BUFFER, {
        filename: "records.pdf",
        contentType: "application/pdf",
      });

    const res = await req;
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.referenceNumber).toMatch(/^RIS-2027-\d{4,}$/);
    expect(res.body.data.status).toBe("submitted");

    const ref = res.body.data.referenceNumber as string;
    const saved = await ApplicationModel.findOne({ referenceNumber: ref });
    expect(saved).not.toBeNull();
    expect(saved?.documents).toHaveLength(6);
    expect(saved?.contactEmail).toBe("parent.nair@example.com");

    const appDir = path.join(uploadDir, "admissions", ref);
    const storedFiles = await listFilesRecursive(appDir);
    expect(storedFiles).toHaveLength(6);
    expect(storedFiles.every((p) => !p.endsWith("photo.jpg"))).toBe(true);

    const tmpFiles = await listFilesRecursive(path.join(uploadDir, "tmp"));
    expect(tmpFiles).toHaveLength(0);

    const serialized = JSON.stringify(res.body);
    expect(serialized).not.toContain("storedName");
    expect(serialized).not.toContain("relativePath");
    expect(serialized).not.toContain("dedupeKey");
    expect(serialized).not.toContain("stack");

    const jsonDoc = saved?.toJSON() as unknown as Record<string, unknown>;
    expect(jsonDoc.dedupeKey).toBeUndefined();
    expect(jsonDoc.contactEmail).toBeUndefined();
    expect(jsonDoc.contactPhones).toBeUndefined();
    const docs = jsonDoc.documents as Record<string, unknown>[];
    expect(docs[0].storedName).toBeUndefined();
    expect(docs[0].relativePath).toBeUndefined();
  });

  it("2. accepts valid application with only the 4 required files", async () => {
    const res = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload()))
    );
    expect(res.status).toBe(201);
    expect(res.body.data.referenceNumber).toMatch(/^RIS-2027-\d{4,}$/);
  });

  it.each([
    "studentPhoto",
    "birthCertificate",
    "parentIdProof",
    "addressProof",
  ])("3. rejects when required file %s is missing and leaves no files on disk", async (missingField) => {
    let req = request(app)
      .post("/api/admissions/apply")
      .field("data", JSON.stringify(makeValidApplicationPayload()));

    if (missingField !== "studentPhoto") {
      req = req.attach("studentPhoto", VALID_JPEG_BUFFER, { filename: "p.jpg", contentType: "image/jpeg" });
    }
    if (missingField !== "birthCertificate") {
      req = req.attach("birthCertificate", VALID_PDF_BUFFER, { filename: "b.pdf", contentType: "application/pdf" });
    }
    if (missingField !== "parentIdProof") {
      req = req.attach("parentIdProof", VALID_PNG_BUFFER, { filename: "i.png", contentType: "image/png" });
    }
    if (missingField !== "addressProof") {
      req = req.attach("addressProof", VALID_PDF_BUFFER, { filename: "a.pdf", contentType: "application/pdf" });
    }

    const res = await req;
    expect(res.status).toBe(400);
    expect(res.body.errors?.[missingField]).toBe(FILE_VALIDATION_MESSAGES.required);
    expect(await ApplicationModel.countDocuments()).toBe(0);
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("4. rejects fake PNG failing magic-byte verification", async () => {
    const res = await request(app)
      .post("/api/admissions/apply")
      .field("data", JSON.stringify(makeValidApplicationPayload()))
      .attach("studentPhoto", VALID_JPEG_BUFFER, { filename: "p.jpg", contentType: "image/jpeg" })
      .attach("birthCertificate", VALID_PDF_BUFFER, { filename: "b.pdf", contentType: "application/pdf" })
      .attach("parentIdProof", FAKE_PNG_BUFFER, { filename: "fake.png", contentType: "image/png" })
      .attach("addressProof", VALID_PDF_BUFFER, { filename: "a.pdf", contentType: "application/pdf" });

    expect(res.status).toBe(400);
    expect(res.body.errors?.parentIdProof).toBe(FILE_VALIDATION_MESSAGES.invalidType);
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("5. rejects file exceeding 5 MB limit", async () => {
    const res = await request(app)
      .post("/api/admissions/apply")
      .field("data", JSON.stringify(makeValidApplicationPayload()))
      .attach("studentPhoto", VALID_JPEG_BUFFER, { filename: "p.jpg", contentType: "image/jpeg" })
      .attach("birthCertificate", OVERSIZED_BUFFER, { filename: "huge.pdf", contentType: "application/pdf" })
      .attach("parentIdProof", VALID_PNG_BUFFER, { filename: "i.png", contentType: "image/png" })
      .attach("addressProof", VALID_PDF_BUFFER, { filename: "a.pdf", contentType: "application/pdf" });

    expect(res.status).toBe(400);
    expect(res.body.errors?.birthCertificate).toBe(FILE_VALIDATION_MESSAGES.tooLarge);
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("6. rejects disallowed MIME type", async () => {
    const res = await request(app)
      .post("/api/admissions/apply")
      .field("data", JSON.stringify(makeValidApplicationPayload()))
      .attach("studentPhoto", VALID_JPEG_BUFFER, { filename: "p.jpg", contentType: "image/jpeg" })
      .attach("birthCertificate", VALID_PDF_BUFFER, { filename: "b.pdf", contentType: "application/pdf" })
      .attach("parentIdProof", Buffer.from("GIF89a"), { filename: "a.gif", contentType: "image/gif" })
      .attach("addressProof", VALID_PDF_BUFFER, { filename: "a.pdf", contentType: "application/pdf" });

    expect(res.status).toBe(400);
    expect(res.body.errors?.parentIdProof).toBe(FILE_VALIDATION_MESSAGES.invalidType);
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("7. rejects unexpected file field name", async () => {
    const res = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload()))
    ).attach("unexpectedDoc", VALID_PDF_BUFFER, {
      filename: "x.pdf",
      contentType: "application/pdf",
    });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Unexpected file field.");
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("8. rejects missing data, invalid JSON, and invalid Zod payload with cleanup", async () => {
    const missing = await attachRequiredFiles(
      request(app).post("/api/admissions/apply")
    );
    expect(missing.status).toBe(400);
    expect(missing.body.errors?.data).toBeTruthy();

    const invalidJson = await attachRequiredFiles(
      request(app).post("/api/admissions/apply").field("data", "{bad json")
    );
    expect(invalidJson.status).toBe(400);
    expect(invalidJson.body.errors?.data).toBeTruthy();

    const invalidZod = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload({ pinCode: "123" })))
    );
    expect(invalidZod.status).toBe(400);
    expect(invalidZod.body.errors?.pinCode).toBeTruthy();
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("9. prevents path traversal via client filename", async () => {
    const res = await request(app)
      .post("/api/admissions/apply")
      .field("data", JSON.stringify(makeValidApplicationPayload()))
      .attach("studentPhoto", VALID_JPEG_BUFFER, { filename: "p.jpg", contentType: "image/jpeg" })
      .attach("birthCertificate", VALID_PDF_BUFFER, { filename: "../../evil.pdf", contentType: "application/pdf" })
      .attach("parentIdProof", VALID_PNG_BUFFER, { filename: "i.png", contentType: "image/png" })
      .attach("addressProof", VALID_PDF_BUFFER, { filename: "a.pdf", contentType: "application/pdf" });

    expect(res.status).toBe(201);
    const allFiles = await listFilesRecursive(uploadDir);
    expect(allFiles.length).toBe(4);
    for (const filePath of allFiles) {
      expect(path.resolve(filePath).startsWith(path.resolve(uploadDir))).toBe(true);
      expect(filePath).not.toContain("evil.pdf");
    }
  });

  it("10. returns 409 on duplicate application without revealing existing reference", async () => {
    const first = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload()))
    );
    expect(first.status).toBe(201);

    const second = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload()))
    );
    expect(second.status).toBe(409);
    expect(second.body.message).toBe(DUPLICATE_APPLICATION_MESSAGE);
    expect(second.body.message).not.toContain(first.body.data.referenceNumber);
    expect(await ApplicationModel.countDocuments()).toBe(1);
    expect(await listFilesRecursive(path.join(uploadDir, "tmp"))).toHaveLength(0);
  });

  it("11. handles 10 concurrent submissions with 10 unique reference numbers", async () => {
    const requests = Array.from({ length: 10 }, (_, idx) =>
      attachRequiredFiles(
        request(app)
          .post("/api/admissions/apply")
          .field(
            "data",
            JSON.stringify(
              makeValidApplicationPayload({
                studentFullName: `Student Concurrent ${idx}`,
                primaryPhone: `987650000${idx}`,
              })
            )
          )
      )
    );

    const responses = await Promise.all(requests);
    expect(responses.every((r) => r.status === 201)).toBe(true);
    const refs = new Set(responses.map((r) => r.body.data.referenceNumber));
    expect(refs.size).toBe(10);
  });

  it("12. cleans up admissions/<ref> directory if database save fails after upload", async () => {
    const spy = vi
      .spyOn(ApplicationModel, "create")
      .mockRejectedValueOnce(new Error("Simulated DB failure"));

    const res = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field("data", JSON.stringify(makeValidApplicationPayload()))
    );
    spy.mockRestore();

    expect(res.status).toBe(500);
    expect(res.body.message).toBe("Internal server error");
    expect(res.body.stack).toBeUndefined();
    expect(await listFilesRecursive(uploadDir)).toHaveLength(0);
  });

  it("status lookup matches email case-insensitively and phone by last 10 digits, returning identical not-found response", async () => {
    const created = await attachRequiredFiles(
      request(app)
        .post("/api/admissions/apply")
        .field(
          "data",
          JSON.stringify(
            makeValidApplicationPayload({
              email: "Parent.Track@Example.com",
              primaryPhone: "9876543210",
            })
          )
        )
    );
    const ref = created.body.data.referenceNumber as string;

    const byEmail = await request(app)
      .post("/api/admissions/status")
      .send({ referenceNumber: ref.toLowerCase(), contact: "PARENT.TRACK@EXAMPLE.COM" });
    expect(byEmail.status).toBe(200);
    expect(byEmail.body.data.found).toBe(true);
    expect(byEmail.body.data.record).toMatchObject({
      referenceNumber: ref,
      applicantName: "Aarav Nair",
      appliedClass: "Grade 3",
      status: "submitted",
    });
    expect(typeof byEmail.body.data.record.lastUpdated).toBe("string");
    expect(typeof byEmail.body.data.record.nextSteps).toBe("string");

    const byPhone = await request(app)
      .post("/api/admissions/status")
      .send({ referenceNumber: ref, contact: "+91 98765 43210" });
    expect(byPhone.status).toBe(200);
    expect(byPhone.body.data.found).toBe(true);

    const wrongContact = await request(app)
      .post("/api/admissions/status")
      .send({ referenceNumber: ref, contact: "wrong@example.com" });
    const unknownRef = await request(app)
      .post("/api/admissions/status")
      .send({ referenceNumber: "RIS-2027-9999", contact: "wrong@example.com" });

    expect(wrongContact.status).toBe(200);
    expect(unknownRef.status).toBe(200);
    expect(wrongContact.body).toEqual(unknownRef.body);
    expect(wrongContact.body).toEqual({
      success: true,
      message: STATUS_NOT_FOUND_MESSAGE,
      data: { found: false },
    });

    const missingFields = await request(app)
      .post("/api/admissions/status")
      .send({});
    expect(missingFields.status).toBe(400);
  });

  it("enforces rate limits with 429 in standard envelope", async () => {
    process.env.RATE_LIMIT_STATUS_MAX = "2";
    const limitedApp = createApp();
    process.env.RATE_LIMIT_STATUS_MAX = "100";

    const r1 = await request(limitedApp)
      .post("/api/admissions/status")
      .send({ referenceNumber: "RIS-2027-0001", contact: "a@b.com" });
    const r2 = await request(limitedApp)
      .post("/api/admissions/status")
      .send({ referenceNumber: "RIS-2027-0001", contact: "a@b.com" });
    const r3 = await request(limitedApp)
      .post("/api/admissions/status")
      .send({ referenceNumber: "RIS-2027-0001", contact: "a@b.com" });

    expect(r1.status).toBe(200);
    expect(r2.status).toBe(200);
    expect(r3.status).toBe(429);
    expect(r3.body.success).toBe(false);
    expect(typeof r3.body.message).toBe("string");
  });
});
