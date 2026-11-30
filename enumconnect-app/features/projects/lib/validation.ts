import { z } from "zod";
import { getNigerianLgas, nigerianStates } from "@/features/auth/lib/nigerianLocations";

export const createProjectSchema = z.object({
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(2000).transform((value) => value || null),
  locationState: z.string().refine((state) => nigerianStates.includes(state), "Select a valid Nigerian state."),
  locationLgas: z.array(z.string()).min(1).max(20),
  startDate: z.preprocess(
    (value) => value === "" ? null : value,
    z.string().date().nullable(),
  ),
  endDate: z.preprocess(
    (value) => value === "" ? null : value,
    z.string().date().nullable(),
  ),
  targetResponses: z.coerce.number().int().positive().max(100000),
}).superRefine(({ locationState, locationLgas, startDate, endDate }, context) => {
  const validLgas = nigerianStates.includes(locationState)
    ? getNigerianLgas(locationState)
    : [];
  if (nigerianStates.includes(locationState) && locationLgas.some((lga) => !validLgas.includes(lga))) {
    context.addIssue({
      code: "custom",
      path: ["locationLgas"],
      message: "Select valid LGAs in the chosen state.",
    });
  }
  if (startDate && endDate && endDate < startDate) {
    context.addIssue({
      code: "custom",
      path: ["endDate"],
      message: "The end date must be on or after the start date.",
    });
  }
});
