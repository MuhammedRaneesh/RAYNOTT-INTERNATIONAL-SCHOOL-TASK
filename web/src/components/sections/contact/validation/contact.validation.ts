import { z } from "zod";

const phoneRegex = /^[+\d\s-]{8,15}$/;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .regex(phoneRegex, "Enter a valid phone number."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .pipe(z.email("Enter a valid email address.")),
  subject: z.string().min(1, "Please select a subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters in your message."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
