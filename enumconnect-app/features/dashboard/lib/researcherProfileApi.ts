import type { ProfileLocation } from "../type";
export type { ProfileLocation } from "../type";

export type ResearcherProfile = {
  id: string;
  fullName: string | null;
  email: string | null;
  emailVerified: boolean;
  phone: string | null;
  phoneVerified: boolean;
  institution: string | null;
  department: string | null;
  researchLevel: string | null;
  researchAreas: string[];
  fieldworkLocations: ProfileLocation[];
  bio: string | null;
  photoUrl: string | null;
  verification: {
    status:
      | "not_started"
      | "pending_review"
      | "more_info_required"
      | "verified"
      | "rejected"
      | "suspended";
    message: string | null;
  };
  updatedAt: string;
};

export type ResearcherProfileResponse = {
  profile: ResearcherProfile;
  completion: {
    percent: number;
    items: { key: string; done: boolean }[];
  };
};

export type ResearcherProfileUpdate = {
  institution?: string | null;
  department?: string | null;
  researchLevel?: string | null;
  researchAreas?: string[];
  fieldworkLocations?: ProfileLocation[];
  bio?: string | null;
  photoPath?: string;
};

type ApiErrorResponse = {
  error?: {
    message?: string;
    fields?: Record<string, string>;
  };
};

export class ResearcherProfileApiError extends Error {
  fields: Record<string, string>;

  constructor(message: string, fields: Record<string, string> = {}) {
    super(message);
    this.name = "ResearcherProfileApiError";
    this.fields = fields;
  }
}

async function requestProfile(
  method: "GET" | "PATCH",
  body?: ResearcherProfileUpdate,
): Promise<ResearcherProfileResponse> {
  const response = await fetch("/api/researcher/profile", {
    method,
    cache: "no-store",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = (await response.json()) as
    | ResearcherProfileResponse
    | ApiErrorResponse;

  if (!response.ok) {
    const error = "error" in result ? result.error : undefined;
    throw new ResearcherProfileApiError(
      error?.message ?? "Could not load or save your profile.",
      error?.fields,
    );
  }

  return result as ResearcherProfileResponse;
}

export function getResearcherProfile(): Promise<ResearcherProfileResponse> {
  return requestProfile("GET");
}

export function updateResearcherProfile(
  body: ResearcherProfileUpdate,
): Promise<ResearcherProfileResponse> {
  return requestProfile("PATCH", body);
}

type PhotoUploadResponse = {
  path: string;
  upload: {
    url: string;
    method: "PUT";
    headers: Record<string, string>;
  };
};

export async function uploadResearcherProfilePhoto(
  file: File,
): Promise<string> {
  const response = await fetch("/api/researcher/profile/photo-upload", {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contentType: file.type, size: file.size }),
  });
  const result = (await response.json()) as
    | PhotoUploadResponse
    | ApiErrorResponse;

  if (!response.ok) {
    const error = "error" in result ? result.error : undefined;
    throw new ResearcherProfileApiError(
      error?.message ?? "Could not prepare the profile photo upload.",
      error?.fields,
    );
  }

  const upload = result as PhotoUploadResponse;
  const uploaded = await fetch(upload.upload.url, {
    method: upload.upload.method,
    headers: upload.upload.headers,
    body: file,
  });

  if (!uploaded.ok) {
    throw new Error("Could not upload the profile photo. Please try again.");
  }

  return upload.path;
}
