import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";

// ---- input validation ------------------------------------------------------

/** "" becomes null so the UI can clear a field; null clears it too. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer`)
    .transform((value) => (value === "" ? null : value))
    .nullable()
    .optional();

const shortLabel = z.string().trim().min(1, "Cannot be empty").max(80, "Use 80 characters or fewer");

const fieldworkLocationSchema = z.object({
  state: shortLabel,
  lgas: z.array(shortLabel).max(50, "Choose at most 50 LGAs per state").default([]),
});

/**
 * Only the editable fields. .strict() rejects everything else, so a client can
 * never send email, phone, role, accountStatus, verification flags or review
 * fields and have them silently accepted.
 */
export const profilePatchSchema = z
  .object({
    institution: optionalText(200),
    department: optionalText(200),
    researchLevel: optionalText(80),
    researchAreas: z.array(shortLabel).max(10, "Choose at most 10 research areas").optional(),
    fieldworkLocations: z
      .array(fieldworkLocationSchema)
      .max(20, "Choose at most 20 states")
      .optional(),
    bio: optionalText(300),
    /** Path returned by photo-upload, sent AFTER the browser has uploaded the file. */
    photoPath: z.string().trim().min(1).max(200).optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "Send at least one field to update.",
  });

export type ProfilePatch = z.infer<typeof profilePatchSchema>;

export const photoUploadSchema = z.object({
  contentType: z.enum(["image/jpeg", "image/png"], {
    message: "Only JPG or PNG images are allowed.",
  }),
  size: z
    .number({ message: "Send the file size in bytes." })
    .int()
    .positive("The file is empty.")
    .max(5 * 1024 * 1024, "Images must be 5 MB or smaller."),
});

// ---- location validation against the reference tables ---------------------

export type FieldworkLocation = { state: string; lgas: string[] };

type LocationResult =
  | { ok: true; value: FieldworkLocation[] }
  | { ok: false; fields: Record<string, string> }
  | { ok: false; unavailable: true };

/**
 * Checks states and LGAs against ng_states / ng_lgas (seeded from the same
 * package the frontend uses) and stores the canonical spelling.
 */
export async function normalizeLocations(
  supabase: SupabaseClient,
  input: FieldworkLocation[],
): Promise<LocationResult> {
  const { data: states, error } = await supabase.from("ng_states").select("code, name");
  if (error || !states || states.length === 0) {
    console.error("ng_states unavailable. Has the locations seed been applied?", error?.code);
    return { ok: false, unavailable: true };
  }

  const byName = new Map(states.map((s) => [s.name.toLowerCase(), s]));
  const fields: Record<string, string> = {};
  const merged = new Map<string, Set<string>>();

  for (const [i, location] of input.entries()) {
    const state = byName.get(location.state.toLowerCase());
    if (!state) {
      fields[`fieldworkLocations.${i}.state`] = "Select a valid Nigerian state.";
      continue;
    }

    let lgaNames: Map<string, string> | null = null;
    if (location.lgas.length > 0) {
      const { data: lgas, error: lgaError } = await supabase
        .from("ng_lgas")
        .select("name")
        .eq("state_code", state.code);
      if (lgaError || !lgas) {
        console.error("ng_lgas lookup failed", lgaError?.code);
        return { ok: false, unavailable: true };
      }
      lgaNames = new Map(lgas.map((l) => [l.name.toLowerCase(), l.name]));
    }

    const set = merged.get(state.name) ?? new Set<string>();
    for (const [j, lga] of location.lgas.entries()) {
      const canonical = lgaNames?.get(lga.toLowerCase());
      if (!canonical) {
        fields[`fieldworkLocations.${i}.lgas.${j}`] = "Select an LGA in this state.";
        continue;
      }
      set.add(canonical);
    }
    merged.set(state.name, set);
  }

  if (Object.keys(fields).length > 0) {
    return { ok: false, fields };
  }
  return {
    ok: true,
    value: [...merged.entries()].map(([state, lgas]) => ({ state, lgas: [...lgas].sort() })),
  };
}

export function dedupeLabels(values: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const value of values) {
    const key = value.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(value);
    }
  }
  return out;
}

// ---- profile completion ----------------------------------------------------

export type CompletionItem = { key: string; done: boolean };

export function computeCompletion(p: {
  institution: string | null;
  department: string | null;
  researchLevel: string | null;
  researchAreas: string[];
  fieldworkLocations: FieldworkLocation[];
  bio: string | null;
  photoPath: string | null;
}) {
  const items: CompletionItem[] = [
    { key: "institution", done: Boolean(p.institution) },
    { key: "department", done: Boolean(p.department) },
    { key: "researchLevel", done: Boolean(p.researchLevel) },
    { key: "researchAreas", done: p.researchAreas.length > 0 },
    { key: "fieldworkLocations", done: p.fieldworkLocations.length > 0 },
    { key: "bio", done: Boolean(p.bio) },
    { key: "photo", done: Boolean(p.photoPath) },
  ];
  const done = items.filter((item) => item.done).length;
  return { percent: Math.round((done / items.length) * 100), items };
}

// ---- loading the full profile ----------------------------------------------

type ResearcherRow = {
  institution: string | null;
  department: string | null;
  research_level: string | null;
  research_areas: string[] | null;
  fieldwork_locations: FieldworkLocation[] | null;
  bio: string | null;
  photo_path: string | null;
  updated_at: string;
};

export async function loadResearcherProfile(
  supabase: SupabaseClient,
  user: { id: string; email?: string | null; phone?: string | null; email_confirmed_at?: string | null; phone_confirmed_at?: string | null },
  fullName: string | null,
) {
  const { data, error } = await supabase
    .from("researcher_profiles")
    .select(
      "institution, department, research_level, research_areas, fieldwork_locations, bio, photo_path, updated_at",
    )
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    console.error("researcher profile lookup failed", error.code);
    return { status: "error" as const };
  }
  if (!data) {
    return { status: "missing" as const };
  }
  const row = data as ResearcherRow;

  const { data: verification } = await supabase
    .from("verification_cases")
    .select("status, user_message")
    .eq("user_id", user.id)
    .maybeSingle();

  let photoUrl: string | null = null;
  if (row.photo_path) {
    const { data: signed, error: signError } = await supabase.storage
      .from("profile-photos")
      .createSignedUrl(row.photo_path, 60 * 60);
    if (signError) {
      console.error("photo url failed", signError.message);
    } else {
      photoUrl = signed?.signedUrl ?? null;
    }
  }

  const researchAreas = row.research_areas ?? [];
  const fieldworkLocations = row.fieldwork_locations ?? [];

  return {
    status: "ok" as const,
    body: {
      profile: {
        id: user.id,
        fullName,
        // Read-only, from Supabase Auth. The profile route never writes these.
        email: user.email ?? null,
        emailVerified: Boolean(user.email_confirmed_at),
        phone: user.phone ? user.phone : null,
        phoneVerified: Boolean(user.phone_confirmed_at),
        institution: row.institution,
        department: row.department,
        researchLevel: row.research_level,
        researchAreas,
        fieldworkLocations,
        bio: row.bio,
        photoUrl,
        verification: {
          status: verification?.status ?? "not_started",
          message: verification?.user_message ?? null,
        },
        updatedAt: row.updated_at,
      },
      completion: computeCompletion({
        institution: row.institution,
        department: row.department,
        researchLevel: row.research_level,
        researchAreas,
        fieldworkLocations,
        bio: row.bio,
        photoPath: row.photo_path,
      }),
    },
  };
}