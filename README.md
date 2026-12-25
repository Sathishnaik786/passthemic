# PASS THE MIC

**YOUR VOICE. YOUR STORY. YOUR PLATFORM.**  
*Beyond The Headlines — Regional Digital Media, Editorial CMS & Mobile Platform*

PASS THE MIC is a full-stack, multilingual digital media and community publishing monorepo serving Hyderabad, Telangana, Andhra Pradesh, and the wider Telugu-speaking audience.

---

## Architecture

This repository is organized as a **pnpm + Turborepo** monorepo:

### Applications (`apps/`)
- **`apps/web`** — Public digital media website (Next.js 15, React 19, Tailwind CSS)
- **`apps/admin`** — Editorial CMS & RBAC Administration Dashboard (Next.js 15, React 19, Tailwind CSS)
- **`apps/mobile`** — Cross-platform Android & iOS mobile application (Expo SDK 54, React Native, Expo Router, YouTube IFrame Player API)
- **`apps/backend`** — Backend API service

### Shared Packages (`packages/`)
- **`packages/i18n`** — Centralized multilingual localization (`en-IN`, `hi-IN`, `te-IN`, `ar`), RTL directionality, `Intl` formatters, and editorial content localization
- **`packages/mock-data`** — Centralized typed mock datasets for articles, videos, podcasts, categories, and demo users
- **`packages/auth`**, **`packages/permissions`**, **`packages/editorial`**, **`packages/database`**, **`packages/types`**, **`packages/validation`**, **`packages/shared`**, **`packages/config`**

---

## Prerequisites

- **Node.js** `>= 20`
- **pnpm** `>= 9`
- **Expo Go** / Android Studio / Xcode (for `apps/mobile`)

---

## Getting Started

Install all workspace dependencies:

```bash
pnpm install
```

### Run Applications

```bash
# Public Website (http://localhost:3000)
pnpm --filter @passthemic/web dev

# Admin CMS Dashboard (http://localhost:3001)
pnpm --filter @passthemic/admin dev

# Mobile App (Expo)
cd apps/mobile && npx expo start -c
```

### TypeScript & Validation Checks

```bash
pnpm --filter @passthemic/i18n typecheck
pnpm --filter @passthemic/web typecheck
pnpm --filter @passthemic/admin typecheck
pnpm --filter @passthemic/mobile typecheck
node packages/i18n/scripts/validate-i18n.mjs
```

---

## Brand Identity

- **Primary Deep Purple:** `#281039`
- **Accent Magenta:** `#F00F68`
- **Ivory:** `#F8F6F3`
- **White:** `#FFFFFF`

Brand assets are stored in `PassTheMic_Logo_Kit/` and integrated across `apps/web/public/`, `apps/admin/public/`, and `apps/mobile/assets/`.
