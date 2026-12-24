---
name: "react"
description: "React 18 frontend conventions: component structure, TanStack Query hooks, Axios API client, and form handling."
arguments: []
triggers: []
rules: []

# React Skill

## Overview
Standard patterns for React single‑page applications.

## Project Layout
```
src/
  pages/         # route components
  components/    # shared UI
  hooks/queries/ # TanStack Query read hooks
  services/api.js # Axios instance with JWT injection
  contexts/AuthContext.js
```

## Data Fetching
- Use `useQuery` for reads, `useMutation` for writes.
- `queryKey` mirrors resource name (`['pessoas']`).
- Invalidate queries on mutation success.

## Authentication
- `AuthContext` exposes `user`, `login()`, `logout()`, `loading`.
- Axios interceptor injects JWT from `localStorage`; redirects on 401.

## Forms
- Controlled inputs; validate on submit.
- Use `react-hook-form` + `zod` when available.
