# Phase 15.4 — Mobile UI/UX Report

- **Navigation:** 5-tab bottom bar (`Home`, `News`, `Mic`, `Saved`, `Profile`) + stack routes (`login`, `register`, `article/[slug]`, `submit-story`).
- **Offline Mock Integration:** `apps/mobile/src/lib/api.ts` falls back to `@passthemic/mock-data` when `apps/backend` is offline.
