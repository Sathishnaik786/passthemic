# Security & Reliability Audit

- **Backend Security Headers & Rate Limiting:** `PASS` — `@fastify/helmet`, `@fastify/rate-limit`, `@fastify/cors`, `@fastify/cookie`, and `zod` validation are configured in `apps/backend`.
- **Admin Demo Authentication:** `WARNING` — `apps/admin` currently runs in frontend-only demo mode (`DEMO_PASSWORD` in `apps/admin/src/lib/rbac.ts`). Do not expose demo mode as production authentication.
- **CORS:** `WARNING` — Ensure `CORS_ORIGINS` in Render explicitly lists only the production Netlify Web and Admin URLs (no wildcard `*` with credentials).
- **Secrets:** `PASS` — No production secrets or API keys are committed in the repository.
