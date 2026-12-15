# Good Realty public launch website

Next.js App Router project for the public, indexable Good Realty website. It follows the pasted launch PRD and uses the supplied Good Realty screenshot as visual direction: restrained warm neutrals, editorial serif typography, cinematic property imagery and a location-led search experience.

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Public routes in this build

- Home and residence search (`/`, `/residences`)
- City, home type and listing detail templates (`/residences/[city]`, `/villas`, `/penthouses`, `/apartments`, `/floors`, `/builder/plots`, `/residences/[city]/[slug]`)
- Locations, new launches, Private Circle and list your property
- About, contact, journal and article pages
- Sign-in and registration preview routes (`/login`, `/signup`)
- Privacy, terms, cookies and branded not found page
- `robots.txt` and `sitemap.xml`

## Before production

This is the public website frontend scaffold. The workspace began empty, so inventory and imagery are preview content, not verified listings. Replace them with approved homes and media before publication. The legal pages are explicitly marked for counsel review.

The sign-in and registration routes are visual previews only: account fields are disabled, and no code is sent or account created. The PRD's shared API, Supabase constraints and RLS, verified listing workflows, real auth/session hand-off, buyer/lister/member app, admin console, media pipeline, enquiry/viewing persistence, WhatsApp/SMS/email providers, CMS, verified company contacts, Cloudflare/Vercel host configuration and production monitoring still need implementation or connection. Configure the authorized WhatsApp number, office/contact details, final brand fonts, hosting domains and the `app.goodrealty.in` integration before go-live.

The homepage omits the reference site's third-party agency logo strip, as the PRD requires written permission for each relationship before displaying it. Only Gurugram, Delhi and Noida appear in launch city navigation.
