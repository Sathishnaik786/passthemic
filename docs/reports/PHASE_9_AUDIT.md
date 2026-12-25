# Phase 9 Pre-Implementation Audit — Mobile Application

**Date:** 2026-12-24  
**Scope:** `apps/mobile`

## 1. Current State
- `apps/mobile/package.json`: Expo `~52.0.0`, `expo-router ~4.0.0`, `expo-secure-store ~14.0.0`, `react 18.3.1`, `react-native 0.76.5`.
- `apps/mobile/app.json`: Configured for iOS (`in.passthemic.app`) and Android (`in.passthemic.app`) with `expo-router` and `expo-secure-store` plugins.
- `apps/mobile/app/(tabs)/_layout.tsx`: 5-tab bottom navigation (`Home | News | Mic | Saved | Profile`).
- `apps/mobile/app/(tabs)/{index,news,mic,saved,profile}.tsx`: Minimal placeholder views.

## 2. Gaps Identified
- Missing `tsconfig.json` in `apps/mobile`.
- Missing centralized API client (`src/lib/api.ts`) with timeout, error normalization, and SecureStore token injection.
- Missing AuthContext (`src/context/AuthContext.tsx`) with `expo-secure-store` session persistence, login, register, logout, and `/auth/me` restoration.
- Missing offline saved articles cache (`src/lib/offline.ts`) and push notification registration (`src/lib/notifications.ts`).
- Missing screens: `/login`, `/register`, `/article/[slug]`, `/submit-story`, `/search`, `/notifications`, `/settings`, and full data-driven implementations for `Home`, `News`, `Mic` (Conversations/Videos/Podcasts), `Saved`, and `Profile`.
