# Local database status

The application uses Next.js routes and .data/store.json. No linked Supabase configuration was found. The proposed migration is not an export of a live schema.

## Proposed relationships

users -> user_roles, lister_profiles, listings, saved_homes, saved_searches, memberships, consents
cities -> localities -> listings -> listing_media, enquiries, viewings, listing_status_history
lister_profiles -> verification_documents; memberships and listings -> private_access; events -> rsvps

## Status

No remote schema was inspected or changed. The proposed migration has only static reference checks. Supabase Auth, PostgreSQL integration, R2 and application migration remain incomplete. Do not deploy the proposed migration.

Environment placeholders contain no actual credentials.