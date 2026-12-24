---
name: "performance"
description: "Guidelines for identifying and fixing performance bottlenecks: queries, rendering, bundle size, and caching."
arguments: []
triggers: []
rules: []

# Performance Skill

## Overview
Systematic approach to performance improvement.

## Frontend
1. **Bundle size** – measure with `npm run build` and inspect chunk sizes.
2. **Re‑renders** – memoize expensive components (`React.memo`, `useMemo`).
3. **Query caching** – use TanStack Query cache options (staleTime, gcTime).
4. **Lazy loading** – code‑split routes/components.

## Backend
1. **N+1 queries** – use `include`/`select` to batch Prisma queries.
2. **Indexes** – add indexes for filtered/sorted columns.
3. **Connection pooling** – use PgBouncer for serverless, Prisma pool in Node.

## Profiling
1. Run app with profiler (`node --inspect`, Chrome DevTools).
2. Measure before/after changes with real data.
3. Set a budget (e.g., p95 < 300ms for API endpoints).

## Checklist
- [ ] No obvious blocking I/O in render.
- [ ] No unnecessary re‑fetches (React Query cache).
- [ ] No missing Prisma indexes on hot queries.
