---
name: "prisma"
description: "Prisma ORM conventions: schema organization, migrations, soft-delete, and client usage."
arguments: []
triggers: []
rules: []

# Prisma Skill

## Overview
Standard patterns for Prisma on Node.js backends.

## Schema Organization
- Single `schema.prisma` as source of truth.
- Group models by domain (`Pessoa`, `Acompanhamento`, `Estoque`, etc.).
- Use `SoftDelete` mixin pattern (boolean `ativo`).
- Enums for statuses, roles, and types.

## Migrations
- `prisma migrate dev` for local schema changes.
- `prisma migrate deploy` for production (manual, deliberate).
- Never edit database directly; always via migration.

## Client Usage
- Singleton `PrismaClient` in `prisma/client.js`.
- Import client where needed; avoid multiple instances.
- Use transactions (`$transaction`) for multi‑table writes (e.g., assistance + stock movement).

## Soft‑Delete
- All models include `ativo Boolean @default(true)`.
- Queries always filter `ativo: true` unless admin override.
- Never `DELETE`; use `update({ where: { id }, data: { ativo: false } })`.
