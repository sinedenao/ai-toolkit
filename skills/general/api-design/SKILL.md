---
name: "api-design"
description: "Guides the design of REST/JSON APIs: naming, versioning, error format, pagination, authentication, and documentation."
arguments: [resource, version]
triggers: []
rules: []

# API Design Skill

## Overview
Provides a checklist for designing consistent, secure, and maintainable APIs.

## When to use
- Creating a new endpoint or resource.
- Refactoring existing API routes.
- Adding versioning or breaking changes.

## Design Checklist
1. **Naming** – plural nouns (`/pessoas`, `/acompanhamentos`), kebab-case URLs.
2. **Versioning** – URL prefix (`/api/v1/`) or header (`Accept: application/vnd.api+json;version=1`).
3. **Methods** – GET (read), POST (create), PUT/PATCH (update), DELETE (remove).
4. **Status codes** – 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Server Error.
5. **Error format** – consistent JSON body: `{ error: { code, message, details } }`.
6. **Pagination** – `?page=` & `?limit=` or cursor‑based with `next`/`prev` links.
7. **Authentication** – Bearer JWT, Google OAuth 2.0, or API key per project rules.
8. **Authorization** – role‑based checks per endpoint (`ADMIN`, `OPERADOR`).
9. **Documentation** – OpenAPI/Swagger or auto‑generated docs.
10. **Idempotency** – safe retries for POST/PUT/PATCH using `Idempotency-Key`.

## Inputs / Outputs
- Input: resource name, target version.
- Output: annotated route list, sample request/response, error contract.

## Recommendations
- Use `express` routers per resource.
- Validate input with `zod` or `joi`.
- Keep business logic in controllers/services, not routes.
