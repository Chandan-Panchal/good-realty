# Database implementation status

The repository currently uses Next.js App Router and its API routes, with a local JSON store in .data/store.json. No SQL migrations or Supabase configuration were found in the repository. The supplied PRD describes React/Vite and Express, which are not present in this checkout.

## Proposed schema
proposed/001_marketplace.sql defines a relational starting point, including roles, listings, media metadata, verification documents, geography, enquiries, viewings, saved homes/searches, memberships, private access, events, RSVPs, audit history and consents. Foreign keys retain history by default. The price floor, unique slugs, user identity uniqueness and duplicate saved-home prevention are represented as constraints.

## Before deployment
Inventory the actual Supabase schema and reconcile this proposal before applying anything. Test in a separate staging project with anonymized data. Existing JSON records use string IDs and need an explicit ID mapping and migration plan. No live database or cloud resources were changed.

The running application still uses the JSON store. Supabase integration, RLS policies, Express migration, R2 storage, verified lister submission gating, transactional audit enforcement, notifications, payment webhooks, exports/deletion and backup/restore configuration remain outstanding. Do not expose this proposed schema to application traffic until access policies and role tests are implemented and reviewed. Enable backups and PITR in the appropriate Supabase project and verify restoration in staging.
