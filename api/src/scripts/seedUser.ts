import { z } from "zod";
import { connectDatabase, disconnectDatabase } from "../config/database.js";
import { normalizeMobile, User } from "../modules/users/user.model.js";

/**
 * Secure CLI script to create an initial Parent, Student, or Staff account.
 * No public registration endpoint is exposed.
 *
 * Supply values via environment variables (never commit real passwords):
 *   SEED_USER_ROLE=parent|student|staff
 *   SEED_USER_NAME="Full Name"
 *   SEED_USER_PASSWORD="strong-password-min-8-chars"
 *   SEED_USER_EMAIL=...            (parent, optional if mobile given)
 *   SEED_USER_MOBILE=...           (parent, optional if email given)
 *   SEED_USER_ADMISSION_NUMBER=... (student, required)
 *   SEED_USER_STAFF_ID=...         (staff, required)
 */
const seedSchema = z
  .object({
    role: z.enum(["parent", "student", "staff"]),
    name: z.string().trim().min(2).max(120),
    password: z.string().min(8, "Password must be at least 8 characters"),
    email: z.string().trim().email().toLowerCase().optional(),
    mobile: z.string().trim().min(7).max(20).optional(),
    admissionNumber: z.string().trim().min(2).max(60).toUpperCase().optional(),
    staffId: z.string().trim().min(2).max(60).toUpperCase().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role === "parent" && !data.email && !data.mobile) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Parent account requires SEED_USER_EMAIL or SEED_USER_MOBILE.",
      });
    }
    if (data.role === "student" && !data.admissionNumber) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Student account requires SEED_USER_ADMISSION_NUMBER.",
      });
    }
    if (data.role === "staff" && !data.staffId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Staff account requires SEED_USER_STAFF_ID.",
      });
    }
  });

function optionalEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value && value.length > 0 ? value : undefined;
}

async function run() {
  const raw = {
    role: optionalEnv("SEED_USER_ROLE"),
    name: optionalEnv("SEED_USER_NAME"),
    password: optionalEnv("SEED_USER_PASSWORD"),
    email: optionalEnv("SEED_USER_EMAIL"),
    mobile: optionalEnv("SEED_USER_MOBILE"),
    admissionNumber: optionalEnv("SEED_USER_ADMISSION_NUMBER"),
    staffId: optionalEnv("SEED_USER_STAFF_ID"),
  };

  const parsed = seedSchema.safeParse(raw);
  if (!parsed.success) {
    console.error("Invalid seed user input:");
    for (const issue of parsed.error.issues) {
      console.error(`  - ${issue.path.join(".") || "input"}: ${issue.message}`);
    }
    process.exit(1);
  }

  await connectDatabase();

  try {
    const data = parsed.data;
    const payload = {
      name: data.name,
      role: data.role,
      password: data.password,
      isActive: true,
      ...(data.email ? { email: data.email } : {}),
      ...(data.mobile ? { mobile: normalizeMobile(data.mobile) } : {}),
      ...(data.admissionNumber ? { admissionNumber: data.admissionNumber } : {}),
      ...(data.staffId ? { staffId: data.staffId } : {}),
    };

    const user = await User.create(payload);
    console.info("User account created successfully:", {
      id: user._id.toString(),
      role: user.role,
      name: user.name,
      ...(user.email ? { email: user.email } : {}),
      ...(user.mobile ? { mobile: user.mobile } : {}),
      ...(user.admissionNumber ? { admissionNumber: user.admissionNumber } : {}),
      ...(user.staffId ? { staffId: user.staffId } : {}),
    });
  } finally {
    await disconnectDatabase();
  }
}

run().catch((err) => {
  console.error("Seed failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
