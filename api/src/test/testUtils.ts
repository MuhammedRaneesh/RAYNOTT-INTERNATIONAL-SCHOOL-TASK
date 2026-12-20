import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer: MongoMemoryServer | null = null;
let tempUploadDir: string | null = null;

export const VALID_PNG_BUFFER = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
  0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
  0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4,
  0x89, 0x00, 0x00, 0x00, 0x0a, 0x49, 0x44, 0x41,
  0x54, 0x78, 0x9c, 0x63, 0x00, 0x01, 0x00, 0x00,
  0x05, 0x00, 0x01, 0x0d, 0x0a, 0x2d, 0xb4, 0x00,
  0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae,
  0x42, 0x60, 0x82,
]);

export const VALID_JPEG_BUFFER = Buffer.from([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46,
  0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01,
  0x00, 0x01, 0x00, 0x00, 0xff, 0xd9,
]);

export const VALID_PDF_BUFFER = Buffer.from(
  "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n",
  "ascii"
);

export const FAKE_PNG_BUFFER = Buffer.from("definitely not a png file", "utf8");

export const OVERSIZED_BUFFER = Buffer.concat([
  VALID_PDF_BUFFER,
  Buffer.alloc(5 * 1024 * 1024 + 1 - VALID_PDF_BUFFER.length, 0x20),
]);

export async function setupTestEnv(): Promise<{ uploadDir: string }> {
  process.env.NODE_ENV = "test";
  process.env.RATE_LIMIT_APPLY_MAX = "100";
  process.env.RATE_LIMIT_ENQUIRY_MAX = "100";
  process.env.RATE_LIMIT_VISIT_MAX = "100";
  process.env.RATE_LIMIT_APPOINTMENT_MAX = "100";
  process.env.RATE_LIMIT_STATUS_MAX = "100";

  tempUploadDir = await fsp.mkdtemp(path.join(os.tmpdir(), "raynott-uploads-"));
  process.env.UPLOAD_DIR = tempUploadDir;

  const externalTestUri = process.env.MONGODB_URI_TEST?.trim();
  if (externalTestUri) {
    await mongoose.connect(externalTestUri);
  } else {
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
  }

  return { uploadDir: tempUploadDir };
}

export async function clearTestDatabase(): Promise<void> {
  if (mongoose.connection.readyState === 1 && mongoose.connection.db) {
    await mongoose.connection.db.dropDatabase();
  }
}

export async function teardownTestEnv(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  if (tempUploadDir) {
    await fsp.rm(tempUploadDir, { recursive: true, force: true });
    tempUploadDir = null;
  }
}

export function dateOffsetFromToday(days: number): string {
  const dt = new Date();
  dt.setUTCHours(0, 0, 0, 0);
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function makeValidApplicationPayload(
  overrides: Record<string, unknown> = {}
): Record<string, unknown> {
  return {
    studentFullName: "Aarav Nair",
    dateOfBirth: "2018-05-14",
    gender: "Male",
    nationality: "Indian",
    bloodGroup: "O+",
    applyingClass: "Grade 3",
    academicYear: "2027–28",
    fatherName: "Rajesh Nair",
    fatherOccupation: "Engineer",
    fatherMobile: "+91 98765 43210",
    motherName: "Divya Nair",
    motherOccupation: "Architect",
    motherMobile: "9876543211",
    guardianName: "",
    guardianRelationship: "",
    primaryPhone: "+91 98765 43210",
    altPhone: "",
    email: "Parent.Nair@Example.COM",
    houseName: "Green Valley Villa",
    street: "MG Road",
    city: "Bengaluru",
    district: "Bengaluru Urban",
    state: "Karnataka",
    pinCode: "560103",
    previousSchoolName: "Little Stars Academy",
    previousSchoolLocation: "Bengaluru",
    previousClass: "Grade 2",
    previousBoard: "CBSE",
    lastAcademicYear: "2026–27",
    reasonForLeaving: "Relocation",
    declarationAccepted: true,
    ...overrides,
  };
}
