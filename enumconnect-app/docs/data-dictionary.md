# Data dictionary

One entry per column. Required by the register's definition of done: every field has a documented purpose, access rule and retention rule. Update this file in the same pull request as each migration.

Retention values marked **TBD** wait on the retention schedule decision (access-architecture.md, section 9, item 4).

## Migration 1: foundation

### profiles (DP-01)

| Column | Purpose | Who can read | Who can write | Retention |
|---|---|---|---|---|
| id | Links to the Supabase Auth user | Owner; support, platform_admin | System (signup trigger) | Life of account |
| role | Account type: researcher, enumerator or staff; drives every access rule | Owner; support, platform_admin | Nobody via API; bootstrap/back-office only | Life of account |
| account_status | Active, suspended or deactivated; suspended accounts lose access | Owner; support, platform_admin | platform_admin via `set_account_status` only | Life of account |
| full_name | Display name for communication | Owner; support, platform_admin | Owner | TBD |
| created_at, updated_at | Record keeping | Same as row | System | Life of account |

Email and optional phone number live in Supabase Auth (`auth.users`) and are not copied here, to avoid a second copy of personal data.

### staff_roles

| Column | Purpose | Who can read | Who can write | Retention |
|---|---|---|---|---|
| user_id, staff_role | Which staff capabilities an account holds | The user; platform_admin; security_auditor | platform_admin via grant/revoke functions only | Life of assignment; history kept in audit_logs |
| granted_by, granted_at | Accountability for who granted a role | Same as row | System | Same as row |

### audit_logs (DP-11)

| Column | Purpose | Who can read | Who can write | Retention |
|---|---|---|---|---|
| occurred_at, actor_id, actor_role | Who did something and when. No foreign key so history outlives users | security_auditor | Triggers and server functions only | TBD (long; tamper-resistant) |
| action, entity_table, entity_id, project_id | What happened and to which record | security_auditor | Same | TBD |
| details | Record references and old/new non-sensitive values. Never sensitive research values | security_auditor | Same | TBD |

Append-only: update, delete and truncate are rejected by triggers.

### notice_acknowledgements (privacy records)

| Column | Purpose | Who can read | Who can write | Retention |
|---|---|---|---|---|
| user_id | Whose acknowledgement | Owner; support | Owner (own rows only) | TBD |
| notice_type, notice_version | Which notice or terms version was presented | Same | Same | TBD |
| presented_at | When it was presented | Same | System default | TBD |

Evidence that a notice was shown. It does not assert consent is the lawful basis for any processing.

## Migration 2: researcher onboarding and projects

### researcher_profiles (DP-02)

| Column | Purpose | Who can read | Who can write | Retention |
|---|---|---|---|---|
| user_id | Links the researcher details to the account | Owner | System (signup trigger) | Life of account |
| institution, research_area | Researcher affiliation and research focus | Owner | Owner while active | TBD |
| department, research_level, short_bio | Details shown to enumerators to build trust | Owner | Owner while active | TBD |
| photo_path | Private Storage object path for the researcher's profile image | Owner (short-lived signed URL) | Owner while active, own folder only | TBD |
| fieldwork_states | States where the researcher expects to run fieldwork | Owner | Owner while active | TBD |
| created_at, updated_at | Record keeping | Owner | System | Life of account |

Phone number is optional and is not stored in `researcher_profiles` or counted toward profile completion.

### projects (DP-05)

| Column | Purpose | Who can read | Who can write | Retention |
|---|---|---|---|---|
| id | Project identifier | Owner; future project members/assigned enumerators per project policies | System | TBD |
| owner_id | Researcher who owns the project | Owner | System from authenticated user | Life of project |
| title, description | Project summary and instructions | Owner; future project members/assigned enumerators per project policies | Owner while active | TBD |
| location_state, location_lgas | Fieldwork locations | Owner; future project members/assigned enumerators per project policies | Owner while active | TBD |
| start_date, end_date | Planned fieldwork dates | Owner; future project members/assigned enumerators per project policies | Owner while active | TBD |
| target_responses | Planned response target | Owner; future project members/assigned enumerators per project policies | Owner while active | TBD |
| status | Draft, recruiting, active, completed or cancelled | Owner; future project members/assigned enumerators per project policies | Server workflow only | Life of project |
| created_at, updated_at | Record keeping | Same as row | System | Life of project |

Suspended researchers may read their own project rows and profile photo, but cannot create or edit projects or edit their profile. Deactivated users have no project/profile-photo access. Project reads never grant access to another researcher's projects.
