import { z } from "zod";

export const loginSchema = z.object({
  body: z.object({
    role: z.enum(["parent", "student", "staff"], {
      error: "Please select a valid role: parent, student, or staff.",
    }),
    identifier: z
      .string({ error: "Identifier is required." })
      .trim()
      .min(1, "Please enter your login identifier.")
      .max(160, "Identifier is too long."),
    password: z
      .string({ error: "Password is required." })
      .min(1, "Please enter your password.")
      .max(128, "Password is too long."),
  }),
});
