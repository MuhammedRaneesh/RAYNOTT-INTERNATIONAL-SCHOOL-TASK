import { z } from "zod";

export const parentFeedbackSchema = z.object({
  name: z.string().trim().min(1, "Parent / Guardian name is required."),
  student: z.string().trim().min(1, "Student name and class are required."),
  topic: z.string().min(1, "Please select a topic."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters in your message."),
});

export type ParentFeedbackFormValues = z.infer<typeof parentFeedbackSchema>;

export const ptmBookingSchema = z.object({
  parentName: z.string().trim().min(1, "Parent name is required."),
  studentInfo: z.string().trim().min(1, "Student name and class are required."),
  slot: z.string().min(1, "Select a preferred time slot."),
  teacher: z.string().trim().min(1, "Enter teacher or subject name."),
});

export type PtmBookingFormValues = z.infer<typeof ptmBookingSchema>;
