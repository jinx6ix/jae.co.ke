// prisma.config.ts
// Prisma ORM v7 — configuration is centralised in this file.
// The `datasource.url` replaces the schema-level `url`/`directUrl` from v5.
import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    // `prisma generate` never connects to the database, so it must not fail
    // just because DATABASE_URL is unset (e.g. npm install in CI). Fall back
    // to a local Postgres URL; real deployments set DATABASE_URL explicitly.
    url: process.env.DATABASE_URL ?? 'postgresql://localhost:5432/jaetravel',
  },
  migrations: {
    seed: 'node prisma/seed.js',
  },
});
