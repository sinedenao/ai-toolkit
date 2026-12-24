---
name: "error-handling"
description: "Standardizes error handling across backend and frontend: try/catch, custom error classes, HTTP mapping, logging, and user‑friendly messages."
arguments: []
triggers: []
rules: []

# Error Handling Skill

## Overview
Define a uniform pattern for catching, logging, and surfacing errors without leaking internals.

## Backend Checklist
1. **Custom error classes** – `NotFoundError`, `ValidationError`, `AuthError`, `BusinessRuleError`.
2. **Centralized middleware** – Express error‑handler that maps errors → HTTP status + JSON body.
3. **No stack traces to client** – log internally (`winston`/`pino`), return generic message.
4. **Async handling** – wrap route handlers with `express-async-errors` or try/catch.
5. **Validation** – run schema validation before business logic; return 400 with field errors.
6. **Database errors** – catch Prisma `P2002` (unique), `P2025` (record not found), map to 409/404.
7. **Logging** – include request ID, user ID (when available), error code, timestamp.

## Frontend Checklist
1. **Axios interceptor** – capture 401 → redirect to login, 403 → show permission denied, 500 → generic alert.
2. **Error boundaries** – React error boundary for UI crashes.
3. **User messages** – friendly copy, avoid technical jargon.
4. **Retry** – optional exponential backoff for transient failures.

## Outputs
- Error object contract: `{ error: { code, message, details? } }`.
- HTTP status mapping table.
