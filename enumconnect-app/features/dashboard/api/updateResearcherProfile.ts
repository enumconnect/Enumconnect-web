import "server-only";
import { createClient } from "@/lib/supabase/server";
import { researcherProfileSchema } from "../lib/validation";

const photoExtensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function PATCH(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) {
    return Response.json({ error: "Invalid profile data" }, { status: 400 });
  }

  const parsed = researcherProfileSchema.safeParse({
    institution: form.get("institution") ?? "",
    researchArea: form.get("researchArea") ?? "",
    department: form.get("department") ?? "",
    researchLevel: form.get("researchLevel") ?? "",
    shortBio: form.get("shortBio") ?? "",
    fieldworkStates: form.getAll("fieldworkStates"),
  });
  if (!parsed.success) {
    return Response.json({ error: "Check the profile fields and try again." }, { status: 400 });
  }

  const fileValue = form.get("photo");
  const photo = fileValue instanceof File && fileValue.size > 0 ? fileValue : null;
  if (photo && (!photoExtensions[photo.type] || photo.size > 5 * 1024 * 1024)) {
    return Response.json(
      { error: "Choose a JPG, PNG, or WebP image up to 5 MB." },
      { status: 400 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { data: account, error: accountError } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  if (accountError) {
    console.error("profile update account lookup failed", accountError.code);
    return Response.json({ error: "Could not update profile" }, { status: 500 });
  }
  if (
    !user.email_confirmed_at ||
    !account ||
    account.role !== "researcher" ||
    account.account_status !== "active"
  ) {
    return Response.json({ error: "Profile updates are not available" }, { status: 403 });
  }

  let photoPath: string | undefined;
  if (photo) {
    const extension = photoExtensions[photo.type];
    photoPath = `${user.id}/profile.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("researcher-photos")
      .upload(photoPath, photo, {
        cacheControl: "3600",
        contentType: photo.type,
        upsert: true,
      });

    if (uploadError) {
      console.error("researcher photo upload failed", uploadError.name);
      return Response.json({ error: "Could not upload profile photo" }, { status: 500 });
    }
  }

  const { data: savedProfile, error: updateError } = await supabase
    .from("researcher_profiles")
    .update({
      institution: parsed.data.institution,
      research_area: parsed.data.researchArea,
      department: parsed.data.department,
      research_level: parsed.data.researchLevel,
      short_bio: parsed.data.shortBio,
      fieldwork_states: parsed.data.fieldworkStates,
      ...(photoPath ? { photo_path: photoPath } : {}),
    })
    .eq("user_id", user.id)
    .select("user_id")
    .maybeSingle();

  if (updateError) {
    console.error("researcher profile update failed", updateError.code);
    return Response.json({ error: "Could not save profile changes" }, { status: 500 });
  }
  if (!savedProfile) {
    return Response.json({ error: "Researcher profile not found" }, { status: 404 });
  }

  return Response.json({ ok: true });
}
