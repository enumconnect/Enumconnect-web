# Data dictionary: migration 3a (researcher profile and photo)

## researcher_profiles: new columns (DP-02)
| Column | Purpose | Read | Write | Retention |
|---|---|---|---|---|
| department | Shown on the researcher profile | Owner; verification_reviewer, support, platform_admin | Owner (max 200) | TBD |
| research_level | Academic level (free text for now) | Same | Owner (max 80) | TBD |
| research_areas | Topics; max 10. Seeded from the signup research area | Same | Owner | TBD |
| fieldwork_locations | JSON array of `{state, lgas[]}`, max 20 states; validated by the API against ng_states / ng_lgas | Same | Owner | TBD |
| bio | Short description, max 300 characters | Same | Owner | TBD |
| photo_path | Private storage path `<user_id>/<uuid>.<jpg|png>` | Same | `set_researcher_photo()` only | Delete file with account |

`phone` and the legacy `research_area` are no longer client-writable.

## Storage bucket profile-photos
Private, JPG/PNG, 5 MB. A user can upload into their own folder and read their own folder (so the backend can create signed URLs). No client updates or deletes. Orphaned old photos are removed by a later cleanup job through the Storage API.
