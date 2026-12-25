# Phase 13.2 — Public Website Prototype Implementation

- **Application:** `apps/web`
- **Integration:** `apps/web/src/lib/api.ts` now uses `@passthemic/mock-data` (`MOCK_ARTICLES`, `filterMockArticles`) as automatic fallback when `apps/backend` is offline.
- **Routes:** All 22 routes build and render realistic English & Telugu demonstration content without requiring a backend or database.
