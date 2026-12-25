# Supabase integration status

Local project URL and publishable key are configured. The Supabase JavaScript client is installed.

Implemented locally:
- Server and browser Supabase client helpers.
- Read-only Supabase Auth health endpoint at /api/v1/health/supabase.
- Validated Supabase Auth signup endpoint at /api/v1/auth/supabase-signup. It stores name and phone as Auth metadata only.

Still using the JSON store:
- Existing login, sessions, dashboards, listings, enquiries and admin workflow.
- Signup UI is not switched to the new endpoint.

Pending:
- Actual Supabase connectivity check in this environment.
- Auth email/redirect configuration in Supabase dashboard.
- Production profile/roles schema and reviewed RLS policies.
- Database migrations and migration execution.
- Cloudflare R2 and private signed media routes.

No remote database change was performed. Do not treat the proposed schema as production-ready.
