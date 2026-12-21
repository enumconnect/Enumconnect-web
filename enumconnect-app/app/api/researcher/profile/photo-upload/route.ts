import { requireResearcher } from "@/lib/api/auth";
import { internalError, validationError } from "@/lib/api/errors";
import { photoUploadSchema } from "@/lib/researcher/profile";

const MAX_BYTES = 5 * 1024 * 1024;

/**
 * Step 1 of 3 for a profile photo:
 *   1. POST here with { contentType, size }  -> short-lived upload URL + path
 *   2. The browser uploads the file to that URL (PUT, file as the body)
 *   3. PATCH /api/researcher/profile with { photoPath: <path> } to attach it
 * The file goes straight to PRIVATE storage; nothing public is ever created.
 */
export async function POST(request: Request) {
  const ctx = await requireResearcher();
  if (ctx instanceof Response) return ctx;

  const parsed = photoUploadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return validationError(parsed.error);
  }
  const { contentType } = parsed.data;

  const extension = contentType === "image/png" ? "png" : "jpg";
  // Always the user's own folder; a fresh random name each time.
  const path = `${ctx.user.id}/${crypto.randomUUID()}.${extension}`;

  const { data, error } = await ctx.supabase.storage
    .from("profile-photos")
    .createSignedUploadUrl(path);

  if (error || !data) {
    console.error("photo upload url failed", error?.message);
    return internalError();
  }

  return Response.json(
    {
      path: data.path,
      upload: {
        url: data.signedUrl,
        token: data.token,
        method: "PUT",
        headers: { "Content-Type": contentType },
      },
      maxBytes: MAX_BYTES,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}