# BUILD — Engineering Lead Exercise (Starter)

A minimal **NestJS + Drizzle + PostgreSQL** starter. The database connection, a
health check, and the migration tooling are already wired, so you can start on
the task the moment it's provided — no boilerplate to fight.

## Prerequisites
- Node LTS (v20+)
- Docker (for the bundled Postgres), or any PostgreSQL you can point at
- Claude Code (authenticated)

## Setup (~2 minutes)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your env file (defaults match the bundled Postgres):
   ```bash
   cp .env.example .env
   ```
3. Start Postgres (optional — skip if you're pointing at your own):
   ```bash
   docker compose up -d
   ```
4. Start the app:
   ```bash
   npm run start:dev
   ```
5. Confirm it's up:
   ```bash
   curl http://localhost:3000/health
   # -> { "status": "ok", "database": "up", "timestamp": "..." }
   ```

## Working with the database (Drizzle)
- Define your tables in `src/db/schema.ts`.
- Push the schema straight to the DB (fast iteration): `npm run db:push`
- Or generate + apply migration files: `npm run db:generate` then `npm run db:migrate`
- Inject the database anywhere:
  ```ts
  import { Inject } from '@nestjs/common';
  import { DRIZZLE, DrizzleDB } from '../db/db.provider';

  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}
  ```

## Project layout
| Path | Purpose |
|---|---|
| `src/db/db.provider.ts` | Drizzle connection + `DRIZZLE` injection token |
| `src/db/schema.ts` | Your table definitions go here |
| `src/health/` | Health check — `GET /health` |
| `drizzle.config.ts` | drizzle-kit configuration |
| `docker-compose.yml` | Local Postgres for development |

The plumbing is done. **The task itself will be provided at the start of the build.**
