import { describe, expect, it } from "vitest";
import {
  dateOffsetFromToday,
  makeValidApplicationPayload,
} from "../../../test/testUtils.js";
import {
  applicationBodySchema,
  statusLookupSchema,
} from "../admissions.validation.js";

describe("admissions.validation", () => {
  it("accepts a valid application payload and normalizes optional empty strings", () => {
    const result = applicationBodySchema.safeParse(
      makeValidApplicationPayload({
        bloodGroup: "",
        altPhone: "",
        guardianName: "",
        street: "",
      })
    );

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.bloodGroup).toBeUndefined();
      expect(result.data.altPhone).toBeUndefined();
      expect(result.data.guardianName).toBeUndefined();
      expect(result.data.street).toBeUndefined();
    }
  });

  const invalidCases: [string, Record<string, unknown>, string][] = [
    ["empty name", { studentFullName: "   " }, "studentFullName"],
    ["bad DOB format", { dateOfBirth: "14-05-2018" }, "dateOfBirth"],
    ["future DOB", { dateOfBirth: dateOffsetFromToday(5) }, "dateOfBirth"],
    ["too young DOB", { dateOfBirth: dateOffsetFromToday(-200) }, "dateOfBirth"],
    ["too old DOB", { dateOfBirth: "1990-01-01" }, "dateOfBirth"],
    ["bad gender", { gender: "Other" }, "gender"],
    ["bad class", { applyingClass: "Grade 99" }, "applyingClass"],
    ["bad blood group", { bloodGroup: "Z+" }, "bloodGroup"],
    ["phone too short", { primaryPhone: "12345" }, "primaryPhone"],
    ["altPhone invalid", { altPhone: "abc" }, "altPhone"],
    ["bad email", { email: "not-an-email" }, "email"],
    ["PIN 5 digits", { pinCode: "56010" }, "pinCode"],
    ["PIN letters", { pinCode: "56A103" }, "pinCode"],
    ["declarationAccepted false", { declarationAccepted: false }, "declarationAccepted"],
  ];

  it.each(invalidCases)("rejects %s on field %s", (_label, override, expectedField) => {
    const result = applicationBodySchema.safeParse(
      makeValidApplicationPayload(override)
    );
    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.issues.map((i) => i.path.join("."));
      expect(fields).toContain(expectedField);
    }
  });

  it("rejects unknown extra keys", () => {
    const result = applicationBodySchema.safeParse(
      makeValidApplicationPayload({ extraField: "nope" })
    );
    expect(result.success).toBe(false);
  });

  it("validates status lookup payload", () => {
    expect(
      statusLookupSchema.safeParse({
        referenceNumber: "ris-2027-0001",
        contact: "parent@example.com",
      }).success
    ).toBe(true);

    expect(
      statusLookupSchema.safeParse({
        referenceNumber: "",
        contact: "",
      }).success
    ).toBe(false);
  });
});
