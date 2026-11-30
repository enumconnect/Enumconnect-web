import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Researcher } from "../type";
import { nameFromEmail } from "./name";

export async function getResearcher(): Promise<Researcher> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("id, role, account_status, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("dashboard profile lookup failed", error.code);
    throw new Error("Could not load researcher profile");
  }

  if (
    !profile ||
    profile.role !== "researcher" ||
    profile.account_status === "deactivated"
  ) {
    redirect("/");
  }

  if (!user.email_confirmed_at) {
    redirect("/verify-account/researcher");
  }

  const { data: researcherProfile, error: researcherProfileError } =
    await supabase
      .from("researcher_profiles")
      .select(
        "institution, research_area, department, research_level, short_bio, photo_path, fieldwork_states",
      )
      .eq("user_id", profile.id)
      .maybeSingle();

  if (researcherProfileError) {
    console.error("researcher profile lookup failed", researcherProfileError.code);
    throw new Error("Could not load researcher profile");
  }

  let photoUrl: string | null = null;
  if (researcherProfile?.photo_path) {
    const { data: photo, error: photoError } = await supabase.storage
      .from("researcher-photos")
      .createSignedUrl(researcherProfile.photo_path, 3600);

    if (photoError) {
      console.error("researcher photo URL creation failed", photoError.name);
      throw new Error("Could not load researcher profile photo");
    }
    photoUrl = photo.signedUrl;
  }

  return {
    id: profile.id,
    fullName: profile.full_name || nameFromEmail(user.email ?? "") || "Researcher",
    email: user.email ?? "",
    phoneNumber:
      typeof user.user_metadata.phone_number === "string"
        ? user.user_metadata.phone_number
        : null,
    status: profile.account_status === "suspended" ? "suspended" : "active",
    emailVerified: Boolean(user.email_confirmed_at),
    hasNotifications: false,
    profile: {
      institution: researcherProfile?.institution ?? null,
      researchArea: researcherProfile?.research_area ?? null,
      department: researcherProfile?.department ?? null,
      researchLevel: researcherProfile?.research_level ?? null,
      shortBio: researcherProfile?.short_bio ?? null,
      photoUrl,
      fieldworkStates: researcherProfile?.fieldwork_states ?? [],
    },
  };
}
