# PASS THE MIC — Web Content Population Report

**Date:** 2026-12-24

## 1. Mock Records Populated (`packages/mock-data/src/catalog.ts`)
- **News (`NEWS`):** 22 records (20 catalog + 2 base)
- **Conversations (`CONVERSATION`):** 11 records
- **People (`PEOPLE_PROFILE`):** 11 records
- **Perspectives (`PERSPECTIVE`):** 11 records
- **Unfiltered (`UNFILTERED`):** 15 records
- **Videos (`VIDEO`):** 15 records (with YouTube embed URLs)
- **Podcasts (`PODCAST`):** 12 records

## 2. Routes Populated
- `/`, `/news`, `/conversations`, `/people`, `/perspectives`, `/unfiltered`, `/videos`, `/podcasts`, `/articles`, `/community`, `/search`.
- All cards link to working detail pages (`/news/[slug]`, `/articles/[slug]`).

## 3. Verification
- `pnpm --filter @passthemic/mock-data test`: **PASS** (3/3 tests)
- `pnpm --filter @passthemic/web build`: **PASS** (30/30 routes)
