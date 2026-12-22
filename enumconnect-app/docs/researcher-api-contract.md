# Researcher API contract (backend response to the frontend handoff)

Status: slice 1 (profile and photo) is implemented. The other P0 slices follow the handoff's order. All routes are under `/api/researcher/`, need a signed-in **researcher** session, and take the user id from the session only.

## Conventions (all researcher routes)

- Errors: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "fields": { "bio": "..." } } }`
  - 400 `VALIDATION_ERROR` (with `fields`, nested paths dotted: `fieldworkLocations.0.state`)
  - 401 `UNAUTHENTICATED` | 403 `FORBIDDEN` | 404 `NOT_FOUND` (missing or not yours, never distinguished) | 409 `CONFLICT`
- JSON bodies, ISO-8601 timestamps, UUID ids. Money (later slices) is integer kobo.
- Lists (later slices) return `{ "items": [...], "nextCursor": "..." | null }`.
- Responses are `Cache-Control: no-store`.
- The existing auth routes keep their own simpler error format (`{ "error": "..." }`) until the frontend wants them aligned.

## Slice 1: researcher profile

### `GET /api/researcher/profile`
```json
{
  "profile": {
    "id": "uuid",
    "fullName": "Alfred David",
    "email": "a@b.com",            "emailVerified": true,
    "phone": "+2348012345678",     "phoneVerified": false,
    "institution": "University of Lagos",
    "department": "Community Health",
    "researchLevel": "PhD",
    "researchAreas": ["Public health"],
    "fieldworkLocations": [{ "state": "Lagos", "lgas": ["Ikeja"] }],
    "bio": "I study maternal health outcomes.",
    "photoUrl": "https://...signed, expires in 1 hour..." ,
    "verification": { "status": "not_started", "message": null },
    "updatedAt": "2026-12-19T09:00:00Z"
  },
  "completion": {
    "percent": 57,
    "items": [{ "key": "institution", "done": true }, "... department, researchLevel, researchAreas, fieldworkLocations, bio, photo"]
  }
}
```
- `email`, `phone` and the two verification flags are read-only (from Supabase Auth). `phone` may be null: the phone entered at signup is stored but not verified (phone OTP is parked in the MVP spec).
- `verification.status` is one of `not_started`, `pending_review`, `more_info_required`, `verified`, `rejected`, `suspended`. `message` is the reviewer's note to show the user.
- `photoUrl` is a private signed URL, null when no photo is set. Do not cache it long-term.

### `PATCH /api/researcher/profile`
All fields optional; send at least one. `""` or `null` clears a text field.
```json
{
  "institution": "string, max 200",
  "department": "string, max 200",
  "researchLevel": "string, max 80",
  "researchAreas": ["max 10 items, each max 80"],
  "fieldworkLocations": [{ "state": "Lagos", "lgas": ["Ikeja"] }],
  "bio": "max 300 characters",
  "photoPath": "path returned by photo-upload"
}
```
- Anything else (email, phone, role, accountStatus, verification, review fields) returns 400 with that field named. Clients can never change them.
- States and LGAs are checked against the database reference tables and saved with canonical spelling. Duplicate research areas are collapsed.
- Returns the same body as GET.

### Photo: 3 steps
1. `POST /api/researcher/profile/photo-upload` with `{ "contentType": "image/jpeg" | "image/png", "size": 123456 }` (max 5 MB)
   -> `{ "path": "...", "upload": { "url": "...", "method": "PUT", "headers": { "Content-Type": "image/png" }, "token": "..." }, "maxBytes": 5242880 }`
2. The browser uploads the file: `PUT` to `upload.url`, file as the request body, with the given `Content-Type` header. (If the plain PUT is rejected, the Supabase SDK's `uploadToSignedUrl(path, token, file)` is the fallback. Tell us.)
3. `PATCH /api/researcher/profile` with `{ "photoPath": "<path>" }`. The server confirms the file exists, is a JPG/PNG up to 5 MB and belongs to this user; otherwise 400 with `fields.photoPath`.

The photo bucket is private. No permanent public URL is ever created.

## Remaining P0 slices (order from the handoff)
2. Dashboard, project CRUD, publish, cancel
3. Project documents (upload URL, finalize, delete, download URL)
4. Enumerator discovery, invitations, saved list, applications
5. Team confirmation, assignments, revocation
6. Monitoring and per-enumerator progress
7. Submission review and flagged-response actions
8. Authorised CSV export

## Decisions we need before slice 2 (see the chat for the reasoning)
1. Platform fee and the project cost formula (the server must calculate it).
2. The project status list (the spec says 9) and how frontend states map to them.
3. Does publishing require a verified researcher? Which documents are required, and does a project go through admin review before it is visible to enumerators?
4. Features the spec v1.0 parks but the handoff mentions: questionnaire file upload, last-sync timestamps (offline sync), nearby/GPS search.
5. Research level options (currently free text, max 80 characters).
