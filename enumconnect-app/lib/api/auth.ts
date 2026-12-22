import type { SupabaseClient, User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { forbidden, internalError, unauthenticated } from "./errors";

export type ResearcherContext = {
  /** Acts AS the signed-in user, so RLS applies to every query. */
  supabase: SupabaseClient;
  user: User;
  fullName: string | null;
};

/**
 * Guard for researcher routes. The user id always comes from the validated
 * session, never from the request. Usage:
 *
 *   const ctx = await requireResearcher();
 *   if (ctx instanceof Response) return ctx;
 */
export async function requireResearcher(): Promise<ResearcherContext | Response> {
  const supabase = await createClient();

  // getUser() validates the token with Supabase Auth (getSession does not).
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) {
    return unauthenticated();
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, account_status, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    console.error("profile lookup failed", profileError.code);
    return internalError();
  }
  if (!profile) {
    return forbidden();
  }
  if (profile.account_status !== "active") {
    return forbidden("Your account is not active.");
  }
  if (profile.role !== "researcher") {
    return forbidden("This area is for researcher accounts.");
  }

  return { supabase, user, fullName: profile.full_name };
}