import { z } from "zod";
import { nigerianStates } from "@/features/auth/lib/nigerianLocations";

export const researcherProfileSchema = z.object({
  institution: z.string().trim().max(200).transform((value) => value || null),
  researchArea: z.string().trim().min(1).max(160),
  department: z.string().trim().min(1).max(120),
  researchLevel: z.enum(["Undergraduate", "Postgraduate", "Lecturer", "Researcher", "Other"]),
  shortBio: z.string().trim().min(1).max(300),
  fieldworkStates: z
    .array(z.string().trim().min(1).max(80))
    .max(37)
    .refine((states) => states.every((state) => nigerianStates.includes(state))),
});
