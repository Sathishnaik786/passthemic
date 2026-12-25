# Phase 6–8 Pre-Implementation Audit

**Date:** 2026-12-24  
**Scope:** `packages/*`, `apps/backend`, `apps/web`, `apps/admin`, `docs/`

## 1. Implemented Features (Verified in Source)
- **Database Schema (`packages/database`):** Full normalized Drizzle ORM schema for Identity/RBAC, Editorial Content & Translations, Workflow, Reader Engagement, Community, and Business/Admin.
- **Auth (`packages/auth`, `apps/backend/src/routes/auth.ts`):** Argon2id password hashing, JWT access/refresh tokens, `/register`, `/login`, `/logout`, `/me`, `requireAuth`, `requirePermission`.
- **Permissions & Editorial (`packages/permissions`, `packages/editorial`):** 15 roles, 34 granular permissions, `canTransitionEditorialStatus`, and `canTransitionTranslationStatus`.
- **Backend Routes (`apps/backend/src/routes/`):** `/health`, `/api/v1/content`, `/api/v1/content/:slug`, `/api/v1/content/:id/transition`, `/api/v1/categories`, `/api/v1/tags`, `/api/v1/bookmarks`, `/api/v1/reading-history`, `/api/v1/submissions`, `/api/v1/newsletter/subscribe`, `/api/v1/roles`, `/api/v1/permissions`, `/api/v1/audit-logs`, `/api/v1/analytics/events`, `/api/v1/advertisements`.
- **Public Website (`apps/web`):** Design system, `Navbar`, `Footer`, `SectionFeed`, `ContentBlockRenderer`, and 13 public routes.
- **Admin CMS (`apps/admin`):** `/admin/dashboard` shell.

## 2. Gaps Identified for Phases 6, 7, and 8

### Phase 6 — Bilingual Publishing Gaps
- Missing backend endpoints for creating/updating translations, assigning translators, and transitioning `translationStatus` (`DRAFT` → `TRANSLATION_ASSIGNED` → `TRANSLATION_IN_PROGRESS` → `TRANSLATION_REVIEW` → `APPROVED` → `PUBLISHED`) with permission checks.
- Missing persistent language selection (cookie/API) and `en`/`te` UI dictionary in `apps/web`.
- Missing admin translation management & review queue UI in `apps/admin`.

### Phase 7 — Advanced RBAC & Administration Gaps
- Missing Roles CRUD, Permissions listing, User-Role assignment, User suspension, and Audit Log recording on sensitive mutations in `apps/backend`.
- Missing PostgreSQL RLS policy SQL migration file.
- Missing `/admin/roles`, `/admin/users`, `/admin/audit-logs`, `/admin/editorial`, `/admin/submissions`, and `/admin/comments` UIs in `apps/admin`.

### Phase 8 — Reader Platform Gaps
- Missing backend endpoints for Comments (create, edit, delete, report, moderate), Reactions (toggle), Polls (list, vote), Notifications (list, mark read), and Profile update.
- Missing public web pages: `/login`, `/register`, `/profile`, `/bookmarks`, `/submit-story`, `/notifications`.

## 3. Security & Testing Gaps
- Need dedicated RBAC integration tests for unauthorized publishing, role escalation, cross-user data access, and translation permission enforcement.
