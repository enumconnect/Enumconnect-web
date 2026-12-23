import { z } from "zod";
import {
  emailSchema,
  loginSchema,
  resendSignupEmailSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/features/auth/lib/validation";
import { photoUploadSchema, profilePatchSchema } from "@/lib/researcher/profile";

// Request schemas are generated from the validators used by the actual handlers.
// Input mode describes JSON sent by callers, before trimming or transformations.
function schema(validator: z.ZodType) {
  const json = z.toJSONSchema(validator, { io: "input", target: "draft-2020-12" });
  delete json.$schema;
  return json;
}

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
function response(description: string, name: string, example?: unknown) {
  return {
    description,
    content: { "application/json": { schema: ref(name), ...(example === undefined ? {} : { example }) } },
  };
}
function body(name: string, examples?: Record<string, { summary: string; value: unknown }>) {
  return {
    required: true,
    content: { "application/json": { schema: ref(name), ...(examples ? { examples } : {}) } },
  };
}
const authError = (description: string, error: string) => response(description, "AuthError", { error });
const researcherErrors = {
  "401": response("No valid session.", "ApiError", { error: { code: "UNAUTHENTICATED", message: "Sign in to continue." } }),
  "403": response("The account is inactive or is not a researcher.", "ApiError", { error: { code: "FORBIDDEN", message: "This area is for researcher accounts." } }),
  "500": response("An internal operation failed.", "ApiError", { error: { code: "INTERNAL_ERROR", message: "Something went wrong. Please try again." } }),
};
const validationResponse = response("Invalid input; fields contains the first error for each field.", "ApiError", {
  error: { code: "VALIDATION_ERROR", message: "Some fields are invalid.", fields: { bio: "Too long." } },
});
const profileNotFound = response("The profile does not exist or is not visible to this user.", "ApiError", {
  error: { code: "NOT_FOUND", message: "Profile not found." },
});
const location = z.object({ state: z.string(), lgas: z.array(z.string()) });
const nullableText = z.string().nullable();
const profileResult = z.object({
  profile: z.object({
    id: z.string().uuid(), fullName: nullableText, email: nullableText,
    emailVerified: z.boolean(), phone: nullableText, phoneVerified: z.boolean(),
    institution: nullableText, department: nullableText, researchLevel: nullableText,
    researchAreas: z.array(z.string()), fieldworkLocations: z.array(location),
    bio: nullableText, photoUrl: nullableText,
    verification: z.object({ status: z.string(), message: nullableText }),
    updatedAt: z.string().datetime({ offset: true }),
  }),
  completion: z.object({
    percent: z.number().min(0).max(100),
    items: z.array(z.object({ key: z.string(), done: z.boolean() })),
  }),
});
const redirectResponse = {
  description: "Browser redirect. Success and failure destinations are described above.",
  headers: { Location: { description: "Relative or absolute destination URL.", schema: { type: "string" } } },
};
const codeParameter = {
  name: "code", in: "query", required: false,
  description: "One-time Supabase authorization code from the email link. Missing/invalid codes redirect to the failure destination.",
  schema: { type: "string" },
};

export const openApiDocument = {
  openapi: "3.1.0",
  info: {
    title: "EnumConnect API",
    version: "1.0.0",
    description: "The implemented Next.js route handlers. Sign in with POST /api/auth/login using your test account, then call protected endpoints in the same browser. Supabase sets HttpOnly session cookies automatically; do not paste tokens into Authorize. Cookie names depend on the Supabase project and may be chunked. Password recovery requires the email callback first. Researcher routes require an active researcher account. Database-backed requests require the server's Supabase environment variables and migrations. Project/payment/monitoring screens without route handlers are not listed as implemented APIs.",
  },
  servers: [{ url: "/", description: "This application (same origin, including its session cookies)" }],
  tags: [
    { name: "Authentication", description: "Sign up, sign in, verification, recovery, and sign out." },
    { name: "Account", description: "Current account and verification details." },
    { name: "Researcher Profile", description: "Profile editing and the three-step private photo upload workflow." },
    { name: "Auth Callbacks", description: "Browser redirects used by Supabase email links." },
    { name: "Documentation", description: "Machine-readable OpenAPI specification." },
  ],
  security: [{ cookieAuth: [] }],
  paths: {
    "/api/auth/signup": { post: {
      tags: ["Authentication"], operationId: "signup", summary: "Create a researcher or enumerator account", security: [],
      description: "Researcher accounts require researchArea. Enumerator accounts require a valid Nigerian state/LGA pair; that relationship is checked at runtime. Phone is optional and, when supplied, must be in valid international format. Passwords need 8–72 characters and a number. Confirmation is sent by email; this response does not guarantee an authenticated session.",
      requestBody: body("SignupRequest", {
        researcher: { summary: "Researcher", value: { role: "researcher", email: "researcher@example.com", password: "Example123!", fullName: "Example Researcher", researchArea: "Public health", institution: "Example University" } },
        enumerator: { summary: "Enumerator", value: { role: "enumerator", email: "enumerator@example.com", password: "Example123!", fullName: "Example Enumerator", state: "Lagos", lga: "Ikeja" } },
      }),
      responses: {
        "201": response("Account created; check your email.", "Message", { message: "Check your email to confirm your account." }),
        "400": authError("Invalid fields or Supabase rejected signup.", "Could not create account"),
      },
    } },
    "/api/auth/login": { post: {
      tags: ["Authentication"], operationId: "login", summary: "Sign in and set session cookies", security: [],
      description: "Use a test account. The browser stores the returned session cookies for subsequent same-origin requests, including Try it out here.",
      requestBody: body("LoginRequest", { login: { summary: "Test credentials", value: { email: "researcher@example.com", password: "Example123!" } } }),
      responses: { "200": response("Signed in; session cookies are set.", "Ok", { ok: true }), "400": authError("Invalid request fields.", "Invalid input"), "401": authError("Credentials rejected.", "Invalid credentials") },
    } },
    "/api/auth/logout": { post: {
      tags: ["Authentication"], operationId: "logout", summary: "Sign out and clear the session", security: [],
      responses: { "200": response("Sign-out attempted; the handler returns ok.", "Ok", { ok: true }) },
    } },
    "/api/auth/forgot-password": { post: {
      tags: ["Authentication"], operationId: "forgotPassword", summary: "Request a password reset email", security: [],
      description: "Returns the same success message whether an account exists, preventing account enumeration. Follow the recovery email link before calling reset-password.",
      requestBody: body("EmailRequest"),
      responses: { "200": response("Recovery request acknowledged.", "Message", { message: "If an account exists for this email, a reset link has been sent." }), "400": authError("Invalid email.", "Invalid input") },
    } },
    "/api/auth/reset-password": { post: {
      tags: ["Authentication"], operationId: "resetPassword", summary: "Set a new password using the recovery session",
      description: "First open the recovery email link in this browser so /auth/callback exchanges its code for a session. Passwords need 8–72 characters and a number.",
      requestBody: body("ResetPasswordRequest"),
      responses: { "200": response("Password updated.", "Ok", { ok: true }), "400": authError("Invalid password or update rejected.", "Invalid password"), "401": authError("Missing or expired session.", "Reset link expired") },
    } },
    "/api/auth/verification/resend-email": { post: {
      tags: ["Authentication"], operationId: "resendSignupEmail", summary: "Resend the signup confirmation email", security: [],
      requestBody: body("ResendEmailRequest"),
      responses: { "200": response("Confirmation email requested.", "Ok", { ok: true }), "400": authError("Invalid request or email could not be sent.", "Could not resend the confirmation email. Please try again.") },
    } },
    "/api/auth/verification/status": { get: {
      tags: ["Account"], operationId: "verificationStatus", summary: "Read the signed-in user's email verification status",
      responses: { "200": response("Current verification and signup metadata.", "VerificationStatus"), "401": authError("No valid session.", "Email confirmation is required.") },
    } },
    "/api/me": { get: {
      tags: ["Account"], operationId: "currentUser", summary: "Read the current user's profile and verification flags",
      responses: {
        "200": response("Current account. The phone value is from Supabase Auth.", "CurrentUser"),
        "401": authError("No valid session.", "Not authenticated"),
        "404": authError("Profile not found.", "Not found"),
        "500": authError("Profile lookup failed.", "Something went wrong"),
      },
    } },
    "/api/researcher/profile": {
      get: {
        tags: ["Researcher Profile"], operationId: "getResearcherProfile", summary: "Read the researcher profile and completion checklist",
        description: "Photo URLs are private signed URLs valid for one hour. Responses are not cached.",
        responses: { "200": response("Profile and completion checklist.", "ResearcherProfileResult"), "404": profileNotFound, ...researcherErrors },
      },
      patch: {
        tags: ["Researcher Profile"], operationId: "updateResearcherProfile", summary: "Update editable researcher profile fields",
        description: "Send at least one field. Unknown/read-only fields are rejected. Empty strings or null clear text fields. State/LGA values are checked against reference tables; duplicate research areas are collapsed. Set photoPath only after a successful signed upload. The server verifies ownership, file type, existence, and size.",
        requestBody: body("ProfilePatchRequest", { profile: { summary: "Update profile text", value: { institution: "Example University", bio: "Public health researcher", fieldworkLocations: [{ state: "Lagos", lgas: ["Ikeja"] }] } } }),
        responses: { "200": response("Updated profile and completion checklist.", "ResearcherProfileResult"), "400": validationResponse, "404": profileNotFound, ...researcherErrors },
      },
    },
    "/api/researcher/profile/photo-upload": { post: {
      tags: ["Researcher Profile"], operationId: "createProfilePhotoUpload", summary: "Create a private profile-photo upload URL",
      description: "1. Request an upload URL here (JPG/PNG, 1–5,242,880 bytes). 2. PUT the actual file to upload.url using upload.headers, or use Supabase uploadToSignedUrl with the returned token. 3. PATCH /api/researcher/profile with photoPath set to path. This endpoint returns an upload destination; it does not itself accept file bytes.",
      requestBody: body("PhotoUploadRequest", { image: { summary: "PNG photo", value: { contentType: "image/png", size: 123456 } } }),
      responses: { "200": response("Signed upload destination and file path.", "PhotoUploadResult"), "400": validationResponse, ...researcherErrors },
    } },
    "/auth/callback": { get: {
      tags: ["Auth Callbacks"], operationId: "authCallback", summary: "Exchange an email-link code for a session", security: [],
      description: "On success redirects to an allowed next path (default /reset-password). Missing/invalid codes redirect to /forgot-password. Browsers follow redirects automatically; this is not a JSON endpoint.",
      parameters: [codeParameter, { name: "next", in: "query", description: "Unrecognized destinations fall back to /reset-password.", schema: { type: "string", enum: ["/reset-password", "/verify-account/researcher", "/verify-account/enumerator"], default: "/reset-password" } }],
      responses: { "307": redirectResponse },
    } },
    "/auth/signup-confirmation": { get: {
      tags: ["Auth Callbacks"], operationId: "signupConfirmation", summary: "Complete signup confirmation and redirect by role", security: [],
      description: "Exchanges the emailed code for a session and redirects to /verify-account/researcher or /verify-account/enumerator. Missing/invalid codes, invalid roles, or user lookup errors redirect to /login. This is not a JSON endpoint.",
      parameters: [codeParameter], responses: { "307": redirectResponse },
    } },
    "/api/openapi": { get: {
      tags: ["Documentation"], operationId: "getOpenApiDocument", summary: "Download the OpenAPI specification", security: [],
      responses: { "200": { description: "The OpenAPI 3.1 document. Import this URL into Postman or another API client.", content: { "application/json": { schema: { type: "object", additionalProperties: true } } } } },
    } },
  },
  components: {
    securitySchemes: {
      cookieAuth: {
        type: "apiKey", in: "cookie", name: "sb-<project-ref>-auth-token",
        description: "Supabase HttpOnly session cookie; <project-ref> is deployment-specific and large sessions use numbered cookie chunks. Sign in via POST /api/auth/login on this origin. Browsers attach the actual cookies automatically; Swagger's Authorize dialog cannot manually set HttpOnly cookies.",
      },
    },
    schemas: {
      SignupRequest: schema(signupSchema),
      LoginRequest: schema(loginSchema),
      EmailRequest: schema(z.object({ email: emailSchema })),
      ResetPasswordRequest: schema(resetPasswordSchema),
      ResendEmailRequest: schema(resendSignupEmailSchema),
      ProfilePatchRequest: { ...schema(profilePatchSchema), minProperties: 1 },
      PhotoUploadRequest: schema(photoUploadSchema),
      Ok: schema(z.object({ ok: z.literal(true) })),
      Message: schema(z.object({ message: z.string() })),
      AuthError: schema(z.object({ error: z.string() })),
      ApiError: schema(z.object({ error: z.object({ code: z.enum(["VALIDATION_ERROR", "UNAUTHENTICATED", "FORBIDDEN", "NOT_FOUND", "CONFLICT", "RATE_LIMITED", "INTERNAL_ERROR"]), message: z.string(), fields: z.record(z.string(), z.string()).optional() }) })),
      VerificationStatus: schema(z.object({ email: z.string(), fullName: z.string(), emailVerified: z.boolean(), role: z.enum(["researcher", "enumerator"]) })),
      CurrentUser: schema(z.object({
        profile: z.object({ id: z.string().uuid(), role: z.string(), account_status: z.string(), full_name: nullableText }),
        phone: nullableText, verification: z.object({ email: z.boolean(), phone: z.boolean() }),
      })),
      ResearcherProfileResult: schema(profileResult),
      PhotoUploadResult: schema(z.object({
        path: z.string(), upload: z.object({ url: z.string().url(), token: z.string(), method: z.literal("PUT"), headers: z.object({ "Content-Type": z.enum(["image/jpeg", "image/png"]) }) }),
        maxBytes: z.literal(5242880),
      })),
    },
  },
};
