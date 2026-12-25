# PASS THE MIC — Homepage Header & Hero Carousel Refinement Report

**Date:** 2026-12-25  
**Scope:** `apps/web`

## 1. Changes Implemented
1. **Removed Top Tagline Strip (`apps/web/src/components/Navbar.tsx`):** Removed the separate purple tagline strip above the main navigation row.
2. **Far-Left Logo (`apps/web/src/components/Navbar.tsx`):** `P` icon + `PASS THE MIC` wordmark is the first visual element on the far left of the main navigation container.
3. **Login & Sign Up Buttons (`apps/web/src/components/Navbar.tsx`):** Connected to `useDemoAuth()`; displays `Login` (`/login`) and `Sign Up` (`/register`) when logged out, and user name (`/profile`) + `Logout` when logged in.
4. **Homepage Hero Carousel (`apps/web/src/components/HeroCarousel.tsx` & `apps/web/src/app/page.tsx`):** Replaced static purple hero with a 4-slide image-based carousel (`object-cover`, dark gradient overlay, prev/next arrows, pagination dots, 5s auto-rotation, pause on hover, and CTA links to `/news`, `/conversations`, `/submit-story`, `/videos`).

## 2. Verification
- `pnpm --filter @passthemic/web typecheck`: **PASS** (0 errors)
- `pnpm --filter @passthemic/web build`: **PASS** (30/30 routes)
