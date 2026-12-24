---
name: "testing"
description: "Guides unit, integration, and end‑to‑end testing: test structure, naming, coverage, mocking, and CI integration."
arguments: []
triggers: []
rules: []

# Testing Skill

## Overview
Standard approach to writing and running tests in Node.js, React, and other stacks.

## Frontend Tests
1. **Unit** – test hooks and pure functions with Jest/Vitest.
2. **Component** – React Testing Library for pages/components.
3. **API** – Axios mock (msw) or integration test against backend.
4. **Query hooks** – use `queryKey` and mock `useQuery`/`useMutation`.

## Backend Tests
1. **Unit** – test services/controllers with mocked Prisma client.
2. **Integration** – test routes with Supertest; use test database (in‑memory or disposable Postgres).
3. **Migration** – verify `npx prisma migrate dev` produces no drift.

## Naming Convention
- `*.test.js` / `*.spec.js` co-located with source.
- `describe`/`it`/`test`, `expect` from the testing library.

## Coverage & CI
- Run `npm test` in CI.
- Enforce coverage thresholds (e.g., 80%).
- Fail build on lint/test errors.
