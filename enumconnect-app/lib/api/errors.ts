import type { ZodError } from "zod";

/**
 * One error shape for every researcher route, as agreed in the frontend handoff:
 *   { error: { code, message, fields? } }
 * 400 invalid input | 401 no session | 403 not permitted | 404 missing or not
 * visible to you | 409 state conflict.
 */
export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export function apiError(
  status: number,
  code: ApiErrorCode,
  message: string,
  fields?: Record<string, string>,
) {
  return Response.json(
    { error: { code, message, ...(fields ? { fields } : {}) } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export const unauthenticated = () =>
  apiError(401, "UNAUTHENTICATED", "Sign in to continue.");

export const forbidden = (message = "You do not have access to this.") =>
  apiError(403, "FORBIDDEN", message);

// Use for "does not exist" AND "exists but is not yours": never reveal which.
export const notFound = (message = "Not found.") =>
  apiError(404, "NOT_FOUND", message);

export const conflict = (message: string) => apiError(409, "CONFLICT", message);

export const internalError = () =>
  apiError(500, "INTERNAL_ERROR", "Something went wrong. Please try again.");

/** First message per field. Nested paths are dotted: "fieldworkLocations.0.state". */
export function fieldErrorsFrom(error: ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    if (issue.code === "unrecognized_keys") {
      const keys = (issue as unknown as { keys?: string[] }).keys ?? [];
      for (const key of keys) {
        fields[key] ??= "This field cannot be changed.";
      }
      continue;
    }
    const key = issue.path.map(String).join(".") || "form";
    if (!(key in fields)) {
      fields[key] = issue.message;
    }
  }
  return fields;
}

export function validationError(error: ZodError) {
  return apiError(400, "VALIDATION_ERROR", "Some fields are invalid.", fieldErrorsFrom(error));
}