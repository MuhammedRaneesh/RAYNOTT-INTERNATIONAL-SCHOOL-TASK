import { z } from "zod";

const phoneRegex = /^[+\d\s-]{8,15}$/;

export const careerApplicationSchema = z.object({
  name: z.string().trim().min(1, "Full name is required."),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .regex(phoneRegex, "Enter a valid phone number."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .pipe(z.email("Enter a valid email address.")),
  position: z.string().min(1, "Select a position."),
  qualification: z.string().trim().min(1, "Qualification is required."),
  experience: z
    .string()
    .trim()
    .min(1, "Years of experience is required.")
    .refine((val) => {
      const n = Number(val);
      return Number.isFinite(n) && n >= 0 && n <= 60;
    }, "Enter a valid number of years (0–60)."),
  coverNote: z.string().trim(),
});

export type CareerApplicationFormValues = z.infer<
  typeof careerApplicationSchema
>;
