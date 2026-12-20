import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../../app.js";
import {
  clearTestDatabase,
  dateOffsetFromToday,
  setupTestEnv,
  teardownTestEnv,
} from "../../../test/testUtils.js";
import { APPOINTMENT_PURPOSES } from "../appointments.constants.js";
import { AppointmentModel } from "../appointments.schema.js";

let app = createApp();

describe("appointments module", () => {
  beforeAll(async () => {
    await setupTestEnv();
    app = createApp();
  });

  beforeEach(clearTestDatabase);
  afterAll(teardownTestEnv);

  it("creates an appointment request", async () => {
    const res = await request(app).post("/api/appointments").send({
      parentName: "Suresh Iyer",
      contactNumber: "+91 98765 43210",
      email: "suresh@example.com",
      purpose: APPOINTMENT_PURPOSES[0],
      preferredDate: dateOffsetFromToday(10),
      preferredTime: "10:30",
      message: "Need details on Grade 6.",
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    const doc = await AppointmentModel.findOne();
    expect(doc?.status).toBe("requested");
    expect(doc?.preferredTime).toBe("10:30");
  });

  it("rejects bad purpose, bad time format, and past date", async () => {
    const base = {
      parentName: "Suresh Iyer",
      contactNumber: "9876543210",
      email: "",
      purpose: APPOINTMENT_PURPOSES[0],
      preferredDate: dateOffsetFromToday(10),
      preferredTime: "10:30",
      message: "",
    };

    const badPurpose = await request(app)
      .post("/api/appointments")
      .send({ ...base, purpose: "Unknown Purpose" });
    expect(badPurpose.status).toBe(400);
    expect(badPurpose.body.errors?.purpose).toBeTruthy();

    const badTime = await request(app)
      .post("/api/appointments")
      .send({ ...base, preferredTime: "25:99" });
    expect(badTime.status).toBe(400);
    expect(badTime.body.errors?.preferredTime).toBeTruthy();

    const pastDate = await request(app)
      .post("/api/appointments")
      .send({ ...base, preferredDate: dateOffsetFromToday(-2) });
    expect(pastDate.status).toBe(400);
    expect(pastDate.body.errors?.preferredDate).toBeTruthy();
  });
});
