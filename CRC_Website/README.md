# Christian Revival Centre Newcastle — website

The website for Christian Revival Centre, Newcastle (KwaZulu-Natal, South Africa), with an admin area where church staff read contact requests and manage events.

- **Public site:** Home, About, Plan a Visit, Ministries, Events, Contact
- **Admin (`/admin`):** contact requests (clear, restore, delete), events (add, edit, publish, delete), admin accounts
- **Stack:** Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, Drizzle ORM, libSQL (Turso's engine, stored as a SQLite file), jose sessions, Argon2 passwords
- **Deploys as:** one Podman container, with the database on a volume

---

## Quick start (local development)

Requires Node.js 24 or newer.

```bash
npm install
cp .env.example .env.local     # then fill in SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run dev
```

Open http://localhost:3000. The first start creates `./data/crc.db`, applies the migrations and creates the first admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Log in at http://localhost:3000/admin.

To make a session secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (standalone server in `.next/standalone`) |
| `npm run lint` | ESLint |
| `npm run db:generate` | Create a migration from changes in `src/db/schema.ts` |
| `npm run db:migrate` | Apply migrations by hand (the app also does this on every start) |
| `npm run db:studio` | Browse the database in Drizzle Studio |

## Configuration

All settings are environment variables. See [`.env.example`](.env.example).

| Variable | Needed | Purpose |
| --- | --- | --- |
| `SESSION_SECRET` | Yes in production | Signs admin login cookies. 32+ random characters. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` | First start only | Creates the first admin while none exist. Remove the password afterwards. |
| `DATABASE_URL` | No | Defaults to `file:./data/crc.db` locally and `file:/data/crc.db` in the container. |
| `DATABASE_AUTH_TOKEN` | Only for hosted Turso | Token for a `libsql://…turso.io` database. |
| `COOKIE_SECURE` | No | Login cookies are HTTPS-only in production. Set `false` only to test over plain http. |

Church details (name, address, service times, pastors, ministries) live in [`src/lib/site.ts`](src/lib/site.ts). Several are placeholders until the real details are confirmed.

---

## Running in a container (Podman)

The [`Containerfile`](Containerfile) builds a small production image. The database lives on a named volume, so rebuilding or replacing the container never loses data.

```bash
# 1. Build the image (--format docker keeps the HEALTHCHECK)
podman build --format docker -t crc-website -f Containerfile .

# 2. Create an env file for the container (do not commit it)
cp .env.example .env
#    set SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD (and ADMIN_NAME)

# 3. Run it
podman run -d --name crc \
  -p 3000:3000 \
  -v crc-data:/data:Z \
  --env-file .env \
  --restart unless-stopped \
  crc-website
```

After the first start, check `podman logs crc` for `Created first admin …`, then remove `ADMIN_PASSWORD` from `.env`.

**Serve it over HTTPS.** Put a reverse proxy (Caddy, Nginx, Traefik) with a certificate in front of port 3000. Admin login cookies are only sent over HTTPS. To try the container on `http://localhost` without a proxy, add `-e COOKIE_SECURE=false`.

**Updating:** build the new image, then `podman rm -f crc` and run step 3 again. Migrations are applied automatically on start.

**Backups:**

```bash
podman volume export crc-data -o crc-data-$(date +%F).tar   # whole volume
podman volume import crc-data crc-data-2026-12-09.tar       # restore (container stopped)
```

Docker works the same way: use `docker` in place of `podman` and drop the `:Z` and `--format docker`.

---

## How it works

```mermaid
flowchart LR
  Visitor --> Public[Public pages]
  Admin --> Panel[/admin pages + actions/]
  Later[Other services, later] -.-> API[/api/v1, later/]
  Public --> Data[Data layer<br/>src/server/*]
  Panel --> Data
  API -.-> Data
  Data --> DB[(libSQL file<br/>/data/crc.db)]
```

- **Data layer** — `src/server/events.ts`, `contacts.ts` and `admins.ts` hold every read and write, with validation (zod). Pages, server actions and the future API all go through it.
- **Database** — tables are defined in TypeScript in `src/db/schema.ts` (code-first). `npm run db:generate` writes the SQL migration into `drizzle/`. Commit those files. `src/instrumentation.ts` applies new migrations when the server starts.
- **Turso or SQLite** — the database is a plain SQLite file read by libSQL. To move to hosted Turso, set `DATABASE_URL=libsql://…` and `DATABASE_AUTH_TOKEN`; no code changes.
- **Caching** — public events are cached with the tag `events`. Admin changes call `updateTag("events")`, so the site updates immediately.
- **Admin security** — passwords are hashed with Argon2. Sessions are signed, `httpOnly` cookies that last 8 hours. `src/proxy.ts` redirects visitors with no session cookie to the login page, and `verifySession()` checks every admin page and action. Login is limited to 10 attempts per 15 minutes from one address.
- **Contact form** — saved to the database through a server action. A hidden trap field catches bots, and each address can send at most 5 messages per 10 minutes.
- **Privacy (POPIA)** — cleared contact requests are deleted automatically 90 days after they were cleared.
- **Times** — admins enter South African time (SAST), and dates are shown in `Africa/Johannesburg` time.

## Project layout

```
src/
  app/
    (site)/          public pages and their layout (header + footer)
    admin/
      login/         login page
      (panel)/       signed-in pages: overview, requests, events, users
      actions.ts     admin server actions
  components/        shared UI (admin/ holds admin-only pieces)
  db/                schema.ts (tables) and client.ts (connection)
  lib/site.ts        church details shown on the site
  server/            data layer, sessions, startup tasks
  instrumentation.ts runs migrations and the first-admin setup on start
  proxy.ts           sends signed-out visitors away from /admin
drizzle/             SQL migrations (generated, committed)
Containerfile        production image
```

## Planned next

- `/api/v1` endpoints with API keys, so other services can read and update events and requests at runtime
- Email alerts for new contact requests
- Real church details: street address, service times, pastors, phone and email
