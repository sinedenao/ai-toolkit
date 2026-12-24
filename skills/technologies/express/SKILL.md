---
name: "express"
description: "Express.js middleware, routing, and conventions for REST APIs."
arguments: []
triggers: []
rules: []

# Express Skill

## Overview
Guidelines for building maintainable Express applications.

## Routing
- One router file per resource (`src/routes/pessoas.js`).
- Mount routers in `src/app.js` with version prefix (`/api/v1`).
- Use `express.Router()` and export the router.

## Middleware Order
1. `helmet()`
2. `cors()`
3. `express.json()`
4. logging (`morgan` or custom)
5. authentication (`auth.js`)
6. routes
7. error handler

## Validation
- Validate request body/query with `zod` or `joi` before reaching controller.
- Return 400 with field‑level errors on failure.
