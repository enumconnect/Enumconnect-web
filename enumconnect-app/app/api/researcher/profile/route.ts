import { requireResearcher } from "@/lib/api/auth";
import {
  apiError,
  internalError,
  notFound,
  validationError,
} from "@/lib/api/errors";
import {
  dedupeLabels,
  loadResearcherProfile,
  normalizeLocations,
  profilePatchSchema,
} from "@/lib/researcher/profile";

const NO_STORE = { "Cache-Control": "no-store" };

async function respond(ctx: Exclude<Awaited<ReturnType<typeof requireResearcher>>, Response>) {
  const result = await loadResearcherProfile(ctx.supabase, ctx.user, ctx.fullName);
  if (result.status === "error") return internalError();
  if (result.status === "missing") return notFound("Profile not found.");
  return Response.json(result.body, { headers: NO_STORE });
}

/** Load the full researcher profile plus profile-completion data. */
export async function GET() {
  const ctx = await requireResearcher();
  if (ctx instanceof Response) return ctx;
  return respond(ctx);
}

/** Save editable profile fields. Everything else is rejected (see profilePatchSchema). */
export async function PATCH(request: Request) {
  const ctx = await requireResearcher();
  if (ctx instanceof Response) return ctx;

  const parsed = profilePatchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return validationError(parsed.error);
  }
  const input = parsed.data;

  // 1) A newly uploaded photo is attached through a database function that
  //    checks the file really exists in storage and is the right size and type.
  if (input.photoPath !== undefined) {
    const { error } = await ctx.supabase.rpc("set_researcher_photo", { p_path: input.photoPath });
    if (error) {
      console.error("set_researcher_photo failed", error.code);
      if (error.code === "P0002") {
        return apiError(400, "VALIDATION_ERROR", "Some fields are invalid.", {
          photoPath: "We could not find that upload. Upload the image again.",
        });
      }
      if (error.code === "22023") {
        return apiError(400, "VALIDATION_ERROR", "Some fields are invalid.", {
          photoPath: "That file is not an accepted image (JPG or PNG, up to 5 MB).",
        });
      }
      if (error.code === "42501") {
        return apiError(403, "FORBIDDEN", "You do not have access to this.");
      }
      return internalError();
    }
  }

  // 2) Plain columns.
  const update: Record<string, unknown> = {};
  if (input.institution !== undefined) update.institution = input.institution;
  if (input.department !== undefined) update.department = input.department;
  if (input.researchLevel !== undefined) update.research_level = input.researchLevel;
  if (input.bio !== undefined) update.bio = input.bio;
  if (input.researchAreas !== undefined) {
    update.research_areas = dedupeLabels(input.researchAreas);
  }
  if (input.fieldworkLocations !== undefined) {
    const locations = await normalizeLocations(ctx.supabase, input.fieldworkLocations);
    if (!locations.ok) {
      if ("unavailable" in locations) return internalError();
      return apiError(400, "VALIDATION_ERROR", "Some fields are invalid.", locations.fields);
    }
    update.fieldwork_locations = locations.value;
  }

  if (Object.keys(update).length > 0) {
    // Runs as the user: RLS (own row only) and column privileges both apply.
    const { data: updated, error } = await ctx.supabase
      .from("researcher_profiles")
      .update(update)
      .eq("user_id", ctx.user.id)
      .select("user_id")
      .maybeSingle();
    if (error) {
      console.error("researcher profile update failed", error.code);
      if (error.code === "23514") {
        return apiError(400, "VALIDATION_ERROR", "Some fields are invalid.");
      }
      return internalError();
    }
    if (!updated) {
      return notFound("Profile not found.");
    }
  }

  return respond(ctx);
}