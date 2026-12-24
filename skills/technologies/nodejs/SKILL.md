---
name: "nodejs"
description: "Node.js backend conventions: project layout, Express setup, environment loading, error handling, and script definitions."
arguments: []
triggers: []
rules: []

# Node.js Skill

## Overview
Standard patterns for Node.js services used across generic projects.

## Project Layout
```
src/
  routes/        # HTTP route definitions
  controllers/   # request handlers
  services/      # business logic
  middleware/    # auth, error, logging
  config/        # env‑based configuration
  utils/         # helpers
```

## Key Conventions
- Load `.env` as early as possible (`dotenv.config()`).
- Use `express.json()` and `express.urlencoded()` middlewares.
- Centralize error handling in `middleware/error.js`.
- Export a `createApp()` function for testing.
- Scripts in `package.json`: `start`, `dev`, `lint`, `test`, `migrate`.

## Security
- `helmet` for HTTP headers.
- `cors` with explicit `ALLOWED_ORIGINS`.
- Rate limiting on auth routes.
