import { z } from "zod";

const phoneRegex = /^[+\d\s-]{8,15}$/;

export const homeEnquirySchema = z.object({
  studentName: z.string().trim().min(1, "Student name is required."),
  parentName: z.string().trim().min(1, "Parent name is required."),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .regex(phoneRegex, "Enter a valid contact phone number."),
  email: z
    .string()
    .trim()
    .refine(
      (val) => !val || z.email().safeParse(val).success,
      "Enter a valid email address."
    ),
  grade: z.string().min(1, "Please select a class."),
  message: z.string().trim(),
});

export type HomeEnquiryFormValues = z.infer<typeof homeEnquirySchema>;
