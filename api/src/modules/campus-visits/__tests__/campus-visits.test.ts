import request from "supertest";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../../../app.js";
import {
  clearTestDatabase,
  dateOffsetFromToday,
  setupTestEnv,
  teardownTestEnv,
} from "../../../test/testUtils.js";
import { VISIT_TIME_SLOTS } from "../campus-visits.constants.js";
import { CampusVisitModel } from "../campus-visits.schema.js";

let app = createApp();

describe("campus-visits module", () => {
  beforeAll(async () => {
    await setupTestEnv();
    app = createApp();
  });

  beforeEach(clearTestDatabase);
  afterAll(teardownTestEnv);

  it("creates a campus visit and coerces visitors string '2' to number 2", async () => {
    const res = await request(app).post("/api/campus-visits").send({
      parentName: "Anita Menon",
      email: "ANITA@EXAMPLE.COM",
      mobile: "+91 98765 43210",
      visitDate: dateOffsetFromToday(7),
      timeSlot: VISIT_TIME_SLOTS[0],
      visitors: "2",
      message: "Would like to see science labs.",
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    const doc = await CampusVisitModel.findOne();
    expect(doc?.visitors).toBe(2);
    expect(doc?.status).toBe("requested");
    expect(doc?.email).toBe("anita@example.com");
  });

  it("rejects past date, date beyond 120 days, invalid slot, and invalid visitors", async () => {
    const base = {
      parentName: "Anita Menon",
      email: "",
      mobile: "9876543210",
      visitDate: dateOffsetFromToday(5),
      timeSlot: VISIT_TIME_SLOTS[0],
      visitors: "2",
      message: "",
    };

    const past = await request(app)
      .post("/api/campus-visits")
      .send({ ...base, visitDate: dateOffsetFromToday(-1) });
    expect(past.status).toBe(400);
    expect(past.body.errors?.visitDate).toBeTruthy();

    const tooFar = await request(app)
      .post("/api/campus-visits")
      .send({ ...base, visitDate: dateOffsetFromToday(121) });
    expect(tooFar.status).toBe(400);
    expect(tooFar.body.errors?.visitDate).toBeTruthy();

    const badSlot = await request(app)
      .post("/api/campus-visits")
      .send({ ...base, timeSlot: "6:00 PM – 7:00 PM" });
    expect(badSlot.status).toBe(400);
    expect(badSlot.body.errors?.timeSlot).toBeTruthy();

    const zeroVisitors = await request(app)
      .post("/api/campus-visits")
      .send({ ...base, visitors: 0 });
    expect(zeroVisitors.status).toBe(400);
    expect(zeroVisitors.body.errors?.visitors).toBeTruthy();

    const tooManyVisitors = await request(app)
      .post("/api/campus-visits")
      .send({ ...base, visitors: 7 });
    expect(tooManyVisitors.status).toBe(400);
    expect(tooManyVisitors.body.errors?.visitors).toBeTruthy();
  });
});
