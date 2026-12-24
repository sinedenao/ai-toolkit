# Architecture Decisions

- **Monorepo** in `vicentinos/` uses backend (Node/Express) + frontend (React SPA) inside one repo.
- **Backend**: Express routes, Prisma ORM (v7), Postgres via docker-compose.
- **Frontend**: React 18, TanStack Query, axios API client.
- **Auth**: Google OAuth 2.0 → JWT, restricted to `ALLOWED_EMAILS`.
- **Deploy**: Vercel (Hobby) for backend + frontend static; Docker compose for local stack.
- **Data model**: Single `Pessoa` entity with roles (`papeis`) and relations for cases, visits, expenses, campaigns, stock movements.
- **Soft delete**: `ativo` boolean column drives lifecycle.
- **Stock**: quantity cache updated via `MovimentoEstoque` (ENTRADA/SAIDA/DESCARTE).
- **Campaigns**: drive item replenishment from inventory.
- **Gemini**: optional API key for suggestion reviews (configured via env).
