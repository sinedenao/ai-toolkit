---
name: "typescript"
description: "TypeScript conventions: strict mode, interfaces, Prisma-generated types, and shared contracts."
arguments: []
triggers: []
rules: []

# TypeScript Skill

## Overview
Type‑safe JavaScript for backend and frontend.

## Settings
- `strict: true` in `tsconfig.json`.
- `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`.

## Conventions
- Prefer `interface` over `type` for object shapes.
- Use `enum` only for fixed domain sets (status, role).
- Generate Prisma types (`prisma generate`) and import from `@prisma/client`.
- Share types between backend and frontend via a `types/` package or barrel exports.

## Linting
- Run `eslint` with `@typescript-eslint` plugin.
- Fix `any` usage gradually.
