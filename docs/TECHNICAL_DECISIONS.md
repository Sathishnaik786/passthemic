# PASS THE MIC — Technical Decisions

1. **Monorepo Tooling (`pnpm` + `Turborepo`):** Chosen for fast, deterministic dependency resolution, workspace protocol (`workspace:*`), and cached parallel builds/tests.
2. **Database (`PostgreSQL` + `Drizzle ORM`):** Provides strict TypeScript schema inference, SQL-first migrations, and full compatibility with Supabase PostgreSQL and local Docker PostgreSQL.
3. **Backend (`Fastify` + `Zod`):** High-performance TypeScript REST API under `/api/v1` with schema validation, OpenAPI generation, rate limiting, and centralized RBAC middleware.
4. **Authentication (`Argon2id` + `JWT` + `Refresh Token Rotation`):** Argon2id for password hashing; short-lived access tokens + rotating refresh tokens stored in HttpOnly cookies (web/admin) and Expo SecureStore (mobile).
5. **Structured Content Blocks:** Articles store structured JSON blocks (headings, paragraphs, quotes, images, embeds, callouts, tables, source references) rather than raw HTML, preventing XSS and enabling native mobile rendering.
6. **Bilingual Model (`en` / `te`):** Content items link via `content_translations` with independent `language`, `translation_status`, and version history so machine translations are never auto-published.
7. **Testing (`Vitest` + `Playwright`):** Vitest for unit and API integration tests across packages and apps; Playwright for end-to-end verification.
