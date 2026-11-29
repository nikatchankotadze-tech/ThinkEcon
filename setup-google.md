# Google accounts activation

Prepared on account-setup; do not treat this as a completed production login test.

## Supabase dashboard
- Authentication → Sign In / Providers → Google: enable, enter Google OAuth web Client ID and secret, Save.
- Site URL: https://thinkecon.pages.dev
- Redirect URL: https://thinkecon.pages.dev/
- Existing student_work table must have SELECT/INSERT/UPDATE/DELETE grants for authenticated and an owner-only RLS policy using auth.uid() = user_id. Anonymous access remains revoked.

## Google client
- JavaScript origin: https://thinkecon.pages.dev
- Redirect URI: https://khniyttteylkczroarne.supabase.co/auth/v1/callback
- Only openid, email, profile scopes are needed. No Google API access or offline Google tokens requested.
- Configure test users while testing; review Audience before inviting students.
- Keep the client secret in Supabase, never in this repository.

## Implementation
Google OAuth uses PKCE. Profile and learning state save under the authenticated user ID. Legacy shared demo data is not imported into accounts. Writes serialize and compare revisions to avoid silent overwrites. Local unsynced recovery is keyed by user ID. Conflicts require downloading the browser backup and opening the saved account version. Profile role is a preference only; this does not implement teacher authorization, shared classes, or AI grading.

## Checks completed
- Node syntax checks.
- Four sync tests: queued edits, offline retry, conflicting revision, stopped account.
- Browser preview: catalog loads, start-course requires account, signup/signin show Google button.
- Public Supabase auth settings reported google=false on 29 November 2026; provider activation is still required.

## Required live checks before student use
Sign in through Google, save a note and profile, reload, sign out, then sign in with a second Google account to verify isolation. Reopen the first account on another device and confirm its saved work. Verify two-tab conflict handling. Check real denied cross-user reads/writes with two authenticated sessions. The browser preview does not substitute for these live checks.
