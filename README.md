# MiniPlay Games

A starter browser-gaming platform built with Next.js, React, TypeScript, Prisma and SQLite (local development). Includes three playable games, account registration/login, score submission, leaderboard and optional Google AdSense slots.

## Included
- 2048 number puzzle (keyboard and on-screen controls)
- Daily word guess game (built-in rotating word list)
- Typing speed test (WPM and accuracy)
- Username/email registration and login; bcrypt password hashes; signed HTTP-only session cookie
- Database-backed scores and leaderboard
- SEO metadata and responsive layout
- Optional AdSense script and ad slots
- Privacy and terms starter pages

## Requirements
- Node.js 20.9 or newer
- npm
- For local development, SQLite is used by default. No separate database server is needed.

## Run locally (Windows PowerShell)
1. Extract the ZIP.
2. Open a terminal in the `miniplay-games` folder.
3. Copy environment file:
   ```powershell
   Copy-Item .env.example .env
   ```
4. Open `.env` and replace `AUTH_SECRET` with a random secret of at least 32 characters. Example generator:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Paste the output as `AUTH_SECRET="..."`.
5. Install packages:
   ```powershell
   npm install
   ```
6. Generate Prisma client and create local database:
   ```powershell
   npx prisma generate
   npx prisma migrate dev --name init
   ```
7. Start:
   ```powershell
   npm run dev
   ```
8. Open http://localhost:3000.

## Run locally (macOS/Linux)
```bash
cp .env.example .env
# Set AUTH_SECRET to a random 32+ character value
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

## Database
The starter uses SQLite for a zero-setup local run. The included Prisma schema currently declares SQLite.

### Switch to PostgreSQL for production
1. In `prisma/schema.prisma`, change:
   ```prisma
   provider = "sqlite"
   ```
   to:
   ```prisma
   provider = "postgresql"
   ```
2. Set `DATABASE_URL` to your managed PostgreSQL connection string, for example:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/miniplay?schema=public"
   ```
3. Run `npx prisma generate`.
4. Create and commit a production migration using a PostgreSQL database:
   ```bash
   npx prisma migrate dev --name init
   ```
5. On the production host, run `npx prisma migrate deploy`.

Do not reuse a SQLite migration history for PostgreSQL. Generate a fresh migration after switching providers, ideally from a clean `prisma/migrations` folder.

## Deploy to Vercel
1. Push this project to a private or public GitHub repository.
2. Create a project at https://vercel.com and import the repository.
3. Provision managed PostgreSQL (Neon, Supabase or another provider).
4. Switch Prisma provider to `postgresql` as described above and create the PostgreSQL migration.
5. In Vercel → Project → Settings → Environment Variables, add:
   - `DATABASE_URL` — PostgreSQL connection string
   - `AUTH_SECRET` — random secret of 32+ characters
   - `NEXT_PUBLIC_SITE_URL` — your production URL, e.g. `https://yourdomain.com`
   - Optional AdSense variables (below)
6. Set the build command to:
   ```bash
   npx prisma generate && npx prisma migrate deploy && next build
   ```
7. Deploy, then add your custom domain in Vercel → Settings → Domains and follow the DNS instructions from your registrar.
8. Test registration, login, score saving and leaderboard on the production domain.

For pooled PostgreSQL providers, use the provider-recommended pooled URL for runtime and a direct URL for migrations if required by that provider. Review current Prisma/provider guidance before production.

## Google AdSense setup
Advertising is disabled until configured.
1. Own the site and publish useful original games/content.
2. Add the site to Google AdSense and complete Google's review. Approval is not guaranteed.
3. Once approved, set:
   ```env
   NEXT_PUBLIC_ADSENSE_CLIENT="ca-pub-XXXXXXXXXXXXXXXX"
   NEXT_PUBLIC_ADSENSE_SLOT_HOME="1234567890"
   NEXT_PUBLIC_ADSENSE_SLOT_GAME="1234567890"
   ```
4. Redeploy. Ad slots appear on the homepage and game pages.
5. Add Google's required `ads.txt` file if instructed in your AdSense account. Do not copy a sample publisher ID.
6. Publish a complete privacy/cookie policy and implement consent controls where required by your audience and applicable laws.

Never click your own ads, encourage invalid clicks, or place ads where they cause accidental clicks. AdSense approval and earnings depend on Google's policies and traffic quality.

## Publishing individual games to game portals
The game logic is client-side and can be adapted for HTML5 game portals. Each portal has its own SDK, packaging, quality and monetization review requirements. This Next.js website is not automatically a CrazyGames/Poki upload package. Read the current portal developer documentation, adapt a game build to the portal's SDK, and submit it for review. Do not assume acceptance or revenue.

## Important production hardening before public launch
This is an MVP foundation, not a fully audited commercial gaming service.
- Add rate limiting to register/login/score APIs (e.g. managed edge/WAF or Redis-backed limiter).
- Add email verification, password reset, abuse reporting and account deletion.
- Add CSRF/origin checks and bot protection to authentication endpoints.
- Add server-side score validation. Current scores are client-submitted and can be forged; do not use them for prizes or paid competitions.
- Add moderation and privacy/cookie consent appropriate to target countries.
- Add monitoring, backups, database connection pooling and error reporting.
- Add tests and accessibility review.
- Review current platform terms before adding ads or distributing games.

## Useful commands
```bash
npm run dev
npm run build
npm run start
npx prisma studio
npx prisma migrate dev --name describe-change
npx prisma migrate deploy
```

## Project structure
```text
src/
  app/
    api/auth/{register,login,logout}/route.ts
    api/me/route.ts
    api/scores/route.ts
    games/[slug]/page.tsx
    account/page.tsx
    leaderboard/page.tsx
    page.tsx
  components/
    games/{Game2048,WordGuess,TypingTest}.tsx
    AdSenseScript.tsx
    AdSlot.tsx
    GameCard.tsx
    Header.tsx
    ScoreSubmit.tsx
  lib/{db,games,session}.ts
prisma/schema.prisma
```
