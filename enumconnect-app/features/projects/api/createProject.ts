import "server-only";
import { createProjectSchema } from "../lib/validation";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const parsed = createProjectSchema.safeParse(
    await request.json().catch(() => null),
  );
  if (!parsed.success) {
    return Response.json({ error: "Check the project details and try again." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }
  if (!user.email_confirmed_at) {
    return Response.json({ error: "Confirm your email before creating a project." }, { status: 403 });
  }

  const { data: account, error: accountError } = await supabase
    .from("profiles")
    .select("role, account_status, full_name")
    .eq("id", user.id)
    .maybeSingle();
  if (accountError) {
    console.error("project creation account lookup failed", accountError.code);
    return Response.json({ error: "Could not create project" }, { status: 500 });
  }
  if (
    !account ||
    account.role !== "researcher" ||
    account.account_status !== "active" ||
    !account.full_name?.trim()
  ) {
    return Response.json({ error: "Project creation is not available" }, { status: 403 });
  }

  const { data: profile, error: profileError } = await supabase
    .from("researcher_profiles")
    .select("research_area, department, research_level, short_bio, photo_path")
    .eq("user_id", user.id)
    .maybeSingle();
  if (profileError) {
    console.error("project creation profile lookup failed", profileError.code);
    return Response.json({ error: "Could not create project" }, { status: 500 });
  }
  if (
    !profile ||
    !profile.research_area?.trim() ||
    !profile.department?.trim() ||
    !profile.research_level?.trim() ||
    !profile.short_bio?.trim() ||
    !profile.photo_path
  ) {
    return Response.json(
      { error: "Complete your profile before creating a project." },
      { status: 403 },
    );
  }

  const { data: project, error: insertError } = await supabase
    .from("projects")
    .insert({
      title: parsed.data.title,
      description: parsed.data.description,
      location_state: parsed.data.locationState,
      location_lgas: parsed.data.locationLgas,
      start_date: parsed.data.startDate,
      end_date: parsed.data.endDate,
      target_responses: parsed.data.targetResponses,
    })
    .select("id")
    .single();

  if (insertError) {
    console.error("project creation failed", insertError.code);
    return Response.json({ error: "Could not save your project" }, { status: 500 });
  }

  return Response.json({ id: project.id }, { status: 201 });
}
