import type { ProfileFields, Researcher } from "@/features/dashboard/type";

const BASE_PERCENT = 60;
const OPTIONAL_WEIGHT = 10;

const completionFields = [
  "department",
  "researchLevel",
  "shortBio",
  "photoUrl",
] as const;

export const profileFieldLabels: Record<(typeof completionFields)[number], string> = {
  department: "Department",
  researchLevel: "Research level",
  shortBio: "Short bio",
  photoUrl: "Profile photo",
};

export function profileProgress(fields: ProfileFields) {
  const missing = completionFields.filter((key) => !fields[key]);
  const baseComplete = Boolean(fields.researchArea);

  return {
    percent:
      (baseComplete ? BASE_PERCENT : 0) +
      (completionFields.length - missing.length) * OPTIONAL_WEIGHT,
    missing,
    baseComplete,
    complete: baseComplete && missing.length === 0,
  };
}

export type ProfileProgress = ReturnType<typeof profileProgress>;

export function createProjectAccess(researcher: Researcher) {
  if (researcher.status === "suspended") return "blocked" as const;
  if (!profileProgress(researcher.profile).complete)
    return "needs-profile" as const;
  return "allowed" as const;
}

export type CreateProjectAccess = ReturnType<typeof createProjectAccess>;
