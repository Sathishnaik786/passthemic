# PASS THE MIC — Implementation Roadmap

## Phase 0: Repository Audit and Architecture
- Inspect repository, verify tooling, document audit, architecture, technical decisions, and roadmap.

## Phase 1: Monorepo Foundation
- Initialize Git, `pnpm` workspace, `turbo.json`, root `package.json`, `tsconfig.json`, `.env.example`, `README.md`.
- Create `apps/{web,admin,backend,mobile}` and `packages/{config,types,validation,permissions,database,auth,editorial,notifications,shared,ui}` skeletons.

## Phase 2: Database and Authentication
- Configure Drizzle ORM + PostgreSQL (`packages/database`) with full normalized schema (Identity, Editorial Content, Workflow, Reader Engagement, Community, Business/Admin).
- Implement Argon2id hashing, JWT access + refresh token rotation, HttpOnly cookies, and RBAC foundations.
- Implement `/api/v1/auth/*` and health endpoints in `apps/backend`.

## Phase 3: Public Website Foundation
- Configure Pass The Mic design tokens (`#281039`, `#F00F68`, `#F8F6F3`, `#FFFFFF`), Space Grotesk, Inter, and Noto Sans Telugu.
- Build responsive navigation, editorial footer, language switcher (`en`/`te`), and database-driven homepage sections.

## Phase 4: Content Management
- Implement content APIs (`/api/v1/content`, `/news`, `/conversations`, `/people`, `/perspectives`, `/unfiltered`, `/videos`, `/podcasts`, `/categories`, `/tags`, `/media`).
- Implement structured rich-content block rendering & sanitization, media management, and all public article/category/tag/search routes.

## Phase 5: Editorial CMS
- Build `apps/admin` dashboard, content CRUD, rich block editor, editorial workflow engine (`DRAFT` -> `SUBMITTED` -> `FACT_CHECK` -> `EDITOR_REVIEW` -> `TRANSLATION` -> `FINAL_APPROVAL` -> `SCHEDULED` -> `PUBLISHED`), and scheduling.

## Phase 6: Bilingual Publishing
- Complete English (`en`) and Telugu (`te`) localization, translation assignment/review workflow, localized metadata, and multilingual SEO/sitemaps.

## Phase 7: Advanced RBAC and Administration
- Seed all 15 roles and granular permissions, build role/permission management UI, user management, audit logs, and application settings.

## Phase 8: Reader Platform
- Implement reader registration/profile, bookmarks, reading history, moderated comments, reactions, polls, story submissions, and notifications.

## Phase 9: Mobile Application
- Build Expo React Native app (`apps/mobile`) with `Home | News | Mic | Saved | Profile` tabs, SecureStore auth, offline saved articles, and push notification setup.

## Phase 10: Analytics and Monetization
- Implement privacy-conscious analytics tracking, admin reporting with CSV export, and advertisements/sponsorships management.

## Phase 11: Security and Performance Audit
- Audit auth, RBAC, RLS, upload validation, rate limiting, SEO, and accessibility.

## Phase 12: Production Deployment Readiness
- Finalize `Dockerfile`, `docker-compose.yml`, `.github/workflows/ci.yml`, `docs/DEPLOYMENT.md`, `docs/ENVIRONMENT_SETUP.md`, run full test suites and builds, and issue readiness report.
