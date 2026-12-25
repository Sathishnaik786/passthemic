# Phase 13.4 — Mobile Mock Data Integration

- **Application:** `apps/mobile`
- **Integration:** `apps/mobile/src/lib/api.ts` now falls back to `@passthemic/mock-data` (`MOCK_ARTICLES`, `filterMockArticles`) for `/content`, `/content/:slug`, and `/submissions` when offline.
- **Verification:** `pnpm --filter @passthemic/mobile typecheck` passes with 0 errors.
