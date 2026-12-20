import { z } from "zod";

export const competitionRegistrationSchema = z.object({
  studentName: z.string().trim().min(1, "Student name is required."),
  grade: z.string().trim().min(1, "Class / Grade is required."),
  contact: z.string().trim().min(5, "Enter a valid parent phone or email."),
  track: z.string().min(1, "Select a competition track."),
});

export type CompetitionRegistrationFormValues = z.infer<
  typeof competitionRegistrationSchema
>;
