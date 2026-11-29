# ThinkEcon account activation

This branch is not ready to deploy until these steps and live tests pass.

1. Create a Supabase project in your account. Run accounts.sql in its SQL editor.
2. Enable Email authentication and email confirmation. Configure Site URL as https://thinkecon.pages.dev.
3. In the Magic Link email template, show {{ .Token }} as the sign-in code. Set OTP expiration and rate limits. Configure production SMTP; the default test email service is not suitable for student launch.
4. Put the project URL and PUBLIC publishable/anon key in dist/account-config.mjs. Never use a service_role or secret key.
5. Test with two different student accounts: signup, invalid/expired code, signin, reload, signout, saved notes and quiz answers on another device. Confirm neither account can access the other's database row. Test simultaneous edits produce a conflict rather than overwriting work.
6. Existing anonymous demo progress must not be silently assigned to a real account. Retain the old browser key for manual export only.

Remaining launch work: connect account UI, verify cloud-save lifecycle and offline recovery, replace local teacher/class placeholders with authorized shared classes, connect paid AI grading if desired, audit graphs/video playback/accessibility, and test account deletion and data export. Do not describe this scaffold as a finished production website.
