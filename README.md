# GrowPain

Turning unhappiness into plants. An emotion-first plant marketplace and community.

> Pain composts. Heartbreak roots. What you tend becomes what you keep.

## Stack
- Next.js 15 (App Router) as a PWA
- Tailwind CSS 4
- TypeScript

## Local dev
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Stripe (test mode)
1. Make a free account at https://stripe.com and stay in **Test mode**.
2. Copy `.env.local.example` → `.env.local` and paste your test keys from
   https://dashboard.stripe.com/test/apikeys
3. Restart `npm run dev`. Buying a plant uses card `4242 4242 4242 4242`,
   any future date, any CVC.

### Webhooks (for order events)
Install the Stripe CLI (`scoop install stripe` or download from
stripe.com/docs/stripe-cli), then in a separate terminal:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Paste the `whsec_...` it prints into `STRIPE_WEBHOOK_SECRET`. The webhook
currently logs paid orders to the console — once Postgres is added it will
persist them.

### Going live
Swap the `pk_test_` / `sk_test_` keys for `pk_live_` / `sk_live_` once your
Stripe account is verified. Set the same env vars on your Vercel project.

## The garden (community)
- `/community` — feed of posts. anyone can scroll without an account.
- `/community/new` — post a photo + what's worrying you about a plant.
- `/community/[id]` — replies. anyone can offer a hand.

Identity is cookie-based for now (set a name at `/name-yourself`). No
signup. When you outgrow that, swap to Clerk: the `getGardener()` /
`upsertGardener()` calls in `src/lib/identity.ts` are the only place to
change.

## Help me choose
- `/help-me-choose` — gardener describes their season, gets a reference URL.
- `/help-me-choose/[id]` — the gardener bookmarks this and comes back for the reply.
- `/admin/curator` — your console. Set `ADMIN_PASSWORD` in `.env.local`,
  sign in, see pending requests, reply with 1–3 plant slugs and a note.

## Data
SQLite at `data/growpain.db` (gitignored). Tables: `posts`, `replies`,
`help_requests`, `curator_responses`, `orders`. Uploaded photos live in
`data/uploads/` and are served from `/uploads/[name]`.

For production: swap `src/lib/db.ts` to Postgres (Neon / Supabase) and
`src/lib/uploads.ts` to Vercel Blob. Schema in `getDb()` translates
directly.

## Roadmap
- [x] Emotion-based browse + plant detail
- [x] Stripe checkout (germination kits + plants)
- [x] Cookie identity (Clerk swap is a 30-min job)
- [x] Community: post a plant, get human advice
- [x] "Help me choose" — human-curated suggestions
- [ ] Email notifications (Resend) when a curator reply lands
- [ ] Deploy to Vercel with Neon + Vercel Blob
- [ ] PWA icons (192/512 PNGs in `/public`) so installable on phones
