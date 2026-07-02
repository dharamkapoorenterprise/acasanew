# Acasa

The marketplace for short term commercial space. Landlords list vacant units; brands book them for anything from a single day to six months.

## Stack

- Next.js 14 (App Router) with TypeScript
- Tailwind CSS
- No external assets: every listing visual is a self contained generated SVG, replaced by real photography once image uploads are added

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel

1. Push this folder to a GitHub repository (or drag the folder into Vercel directly).
2. Go to vercel.com, click "Add New Project", and import the repository.
3. Vercel detects Next.js automatically. No configuration or environment variables are needed.
4. Click Deploy. The site is live in about a minute.

## What is real versus demo in this build

Everything visual and every user flow is fully built: browse and filtering, listing pages with term summaries, enquiry submission with term validation and live cost estimates, saved spaces, both dashboards, landlord listing submission, and auth screens.

Data persistence is client side (browser localStorage) in this build, which means:

- Enquiries sent from listing pages appear in both dashboards on the same browser.
- The landlord dashboard treats the visitor as the owner of the first three listings so the triage flow can be tested end to end.
- Nothing is shared between visitors yet; that requires the database layer.

## Next phase: making it transactional

The code is structured so each of these plugs in without a rewrite:

1. **Database**: Vercel Postgres or Supabase. The interfaces in `lib/data.ts` (Listing) and `lib/store.ts` (Enquiry) map one to one onto the first tables. Replace the functions in `lib/store.ts` with API calls; nothing else changes.
2. **Authentication**: Auth.js or Supabase Auth, with a `role` field (brand or landlord) on the user record. The dashboards already split by role.
3. **Image uploads**: Vercel Blob or Supabase Storage. Swap `SpaceVisual` for an image carousel per listing.
4. **Messaging**: a `messages` table keyed to enquiry id turns each enquiry card into a thread.
5. **Payments and deposits**: Stripe Connect, so booking payments flow landlord side with the platform fee deducted automatically.
6. **Legal**: the licence agreement between landlord and brand needs solicitor review before real bookings run through the platform. The product only captures and communicates commercial terms.

## Structure

```
app/            Pages (landing, browse, spaces/[id], dashboards, etc.)
components/     UI components (cards, forms, dashboards, nav)
lib/data.ts     Listing model and seed data
lib/store.ts    Client side enquiry and saved-space store (future API boundary)
```
