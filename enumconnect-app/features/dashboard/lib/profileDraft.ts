import type { ProfileFields, ProfileLocation,  Researcher } from "../type";

export type ResearcherProfileDraft = {
  fullName: string;
  email: string;
  phone: string;
  institution: string;
  researchAreas: string[];
  fieldworkLocations: ProfileLocation[];
  profile: ProfileFields;
};

const storageKey = (userId: string) => `enumconnect-profile-preview:${userId}`;
export const profileDraftUpdatedEvent = "enumconnect-profile-preview-updated";

export async function createProfilePhotoPreview(file: File): Promise<string> {
  const image = await createImageBitmap(file);
  const maxDimension = 512;
  const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));

  const context = canvas.getContext("2d");
  if (!context) {
    image.close();
    throw new Error("Could not process that image. Please try another file.");
  }

  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();

  return canvas.toDataURL("image/jpeg", 0.82);
}

export function createProfileDraft(
  researcher: Researcher,
): ResearcherProfileDraft {
  return {
    fullName: researcher.fullName,
    email: researcher.email,
    phone: researcher.phone,
    institution: researcher.institution,
    researchAreas: researcher.researchAreas,
    fieldworkLocations: researcher.fieldworkLocations,
    profile: researcher.profile,
  };
}

export function readProfileDraft(
  userId: string,
): ResearcherProfileDraft | null {
  if (typeof window === "undefined") return null;

  const saved = window.sessionStorage.getItem(storageKey(userId));
  if (!saved) return null;

  let value: unknown;
  try {
    value = JSON.parse(saved);
  } catch {
    throw new Error("Saved profile preview data is invalid. Clear this tab's session storage and try again.");
  }

  if (!isProfileDraft(value)) {
    throw new Error("Saved profile preview data is invalid. Clear this tab's session storage and try again.");
  }

  return value;
}

export function saveProfileDraft(
  userId: string,
  draft: ResearcherProfileDraft,
) {
  // Backend TODO: replace this tab-local draft and readProfileDraft with the
  // authenticated profile API; load saved fields in getResearcher and upload
  // photos to storage instead of keeping a data URL here.
  window.sessionStorage.setItem(storageKey(userId), JSON.stringify(draft));
  window.dispatchEvent(new CustomEvent(profileDraftUpdatedEvent, { detail: draft }));
}

export function clearProfileDraft(userId: string) {
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem(storageKey(userId));
  }
}

function isProfileDraft(value: unknown): value is ResearcherProfileDraft {
  if (typeof value !== "object" || value === null) return false;
  const draft = value as Record<string, unknown>;
  const profile = draft.profile;

  return (
    typeof draft.fullName === "string" &&
    typeof draft.email === "string" &&
    typeof draft.phone === "string" &&
    typeof draft.institution === "string" &&
    Array.isArray(draft.researchAreas) &&
    draft.researchAreas.every((area) => typeof area === "string") &&
    Array.isArray(draft.fieldworkLocations) &&
    draft.fieldworkLocations.every(
      (location: unknown) =>
        typeof location === "object" &&
        location !== null &&
        "state" in location &&
        typeof location.state === "string" &&
        "lgas" in location &&
        Array.isArray(location.lgas) &&
        location.lgas.every((lga: unknown) => typeof lga === "string"),
    ) &&
    typeof profile === "object" &&
    profile !== null &&
    "department" in profile &&
    (typeof profile.department === "string" || profile.department === null) &&
    "researchLevel" in profile &&
    (typeof profile.researchLevel === "string" || profile.researchLevel === null) &&
    "shortBio" in profile &&
    (typeof profile.shortBio === "string" || profile.shortBio === null) &&
    "photoUrl" in profile &&
    (typeof profile.photoUrl === "string" || profile.photoUrl === null)
  );
}
