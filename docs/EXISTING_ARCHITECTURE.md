# PASS THE MIC — Existing Architecture

**Date:** 2026-12-24  
**Status:** Greenfield (Pre-Phase 1)

## Current State

There is no pre-existing application code, database schema, or infrastructure configuration in `/Users/sathish/Documents/GitHub/passthemic`.

## Target Architecture Overview

The platform will be established as a `pnpm` + `Turborepo` TypeScript monorepo:

- `apps/web` — Public-facing bilingual (English & Telugu) editorial website (Next.js App Router, Tailwind CSS, TanStack Query).
- `apps/admin` — Editorial CMS & administration dashboard (Next.js App Router, RBAC-protected).
- `apps/backend` — Centralized REST API (Fastify, TypeScript, Zod, OpenAPI, Argon2id, JWT/HttpOnly cookies).
- `apps/mobile` — Cross-platform iOS & Android app (Expo React Native, Expo Router, SecureStore, Expo Notifications).
- `packages/config` — Shared TypeScript, ESLint, and Tailwind/design-system configurations.
- `packages/types` — Shared domain TypeScript interfaces and enums.
- `packages/validation` — Shared Zod schemas for API, forms, and environment validation.
- `packages/permissions` — Granular RBAC roles, permissions, and evaluation helpers.
- `packages/database` — Drizzle ORM schemas, migrations, seeders, and PostgreSQL client.
- `packages/auth` — Password hashing (Argon2id), token signing/verification, and session helpers.
- `packages/editorial` — Editorial workflow state machine and translation workflow rules.
- `packages/notifications` — Event-driven notification abstractions (in-app, email, push).
- `packages/shared` — Shared utilities (slugification, reading time, formatting, sanitization).
- `packages/ui` — Shared React UI primitives and Pass The Mic design tokens.
