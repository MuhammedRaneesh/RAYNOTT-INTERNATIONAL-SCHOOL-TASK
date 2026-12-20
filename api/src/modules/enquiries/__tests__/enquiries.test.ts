import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../../app.js";
import {
  clearTestDatabase,
  setupTestEnv,
  teardownTestEnv,
} from "../../../test/testUtils.js";
import { EnquiryModel } from "../enquiries.schema.js";

let app = createApp();

describe("enquiries module", () => {
  beforeAll(async () => {
    await setupTestEnv();
    app = createApp();
  });

  beforeEach(clearTestDatabase);
  afterAll(teardownTestEnv);

  it("creates an enquiry with default source 'admissions' and grade-band string", async () => {
    const res = await request(app).post("/api/enquiries").send({
      parentName: "Meera Rao",
      email: "MEERA@EXAMPLE.COM",
      mobile: "+91 98765 43210",
      studentName: "Diya Rao",
      interestedClass: "Senior Secondary Education (Grades 11 – 12)",
      contactMethod: "WhatsApp",
      message: "Looking for science stream details.",
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe("Enquiry received.");
    expect(typeof res.body.data.receivedAt).toBe("string");

    const doc = await EnquiryModel.findOne();
    expect(doc?.source).toBe("admissions");
    expect(doc?.status).toBe("new");
    expect(doc?.email).toBe("meera@example.com");
  });

  it("accepts source 'home' with empty email", async () => {
    const res = await request(app).post("/api/enquiries").send({
      parentName: "Kiran",
      email: "",
      mobile: "9876543210",
      studentName: "Ananya",
      interestedClass: "Primary Education (Grades 1 – 5)",
      source: "home",
    });

    expect(res.status).toBe(201);
    const doc = await EnquiryModel.findOne();
    expect(doc?.source).toBe("home");
    expect(doc?.contactMethod).toBe("Phone Call");
  });

  it("rejects missing mobile and invalid email", async () => {
    const res = await request(app).post("/api/enquiries").send({
      parentName: "Kiran",
      email: "not-valid",
      mobile: "",
      studentName: "Ananya",
      interestedClass: "Grade 1",
    });

    expect(res.status).toBe(400);
    expect(res.body.errors?.mobile).toBeTruthy();
    expect(res.body.errors?.email).toBeTruthy();
  });
});
