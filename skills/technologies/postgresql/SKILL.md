---
name: "postgresql"
description: "PostgreSQL conventions: schema design, migrations, soft-delete, indexing, and connection pooling."
arguments: []
triggers: []
rules: []

# PostgreSQL Skill

## Overview
Guidelines for using Postgres with Prisma ORM.

## Design
- Primary keys: `id Int @id @default(autoincrement())`.
- Timestamps: `createdAt DateTime @default(now())`, `updatedAt DateTime @updatedAt`.
- Soft-delete: `ativo Boolean @default(true)`.
- Indexes on frequently filtered columns (`email`, `cpf`, `status`).

## Migrations
- `prisma migrate dev` locally.
- `prisma migrate deploy` in production (manual).

## Connection
- Connection string via `POSTGRES_URL` env var.
- Use `@prisma/adapter-pg` for serverless (Vercel) if needed.
