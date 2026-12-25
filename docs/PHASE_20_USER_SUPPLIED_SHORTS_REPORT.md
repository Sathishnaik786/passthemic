# Phase 20 — User-Supplied YouTube Shorts Report

**Date:** 2026-12-24  
**Scope:** `packages/mock-data`, `apps/web`

## 1. Integrated YouTube Shorts (`/videos`)
1. `T1eMtSTyv7Y` — `https://www.youtube.com/shorts/T1eMtSTyv7Y`
2. `ByIrEzIBvHE` — `https://www.youtube.com/shorts/ByIrEzIBvHE`
3. `kvzjuej3t0M` — `https://www.youtube.com/shorts/kvzjuej3t0M`
4. `sE7PnH81HmQ` — `https://www.youtube.com/shorts/sE7PnH81HmQ`
5. `AkkNVr4RYYw` — `https://www.youtube.com/shorts/AkkNVr4RYYw`
6. `gULELnEKfYI` — `https://www.youtube.com/shorts/gULELnEKfYI`
7. `pPZBq71nQuo` — `https://www.youtube.com/shorts/pPZBq71nQuo`
8. `6G5fu10Rpq8` — `https://www.youtube.com/shorts/6G5fu10Rpq8`
9. `GlARoTvp82A` — `https://www.youtube.com/shorts/GlARoTvp82A`

## 2. Behaviour Implemented
- Vertical `9:16` (`aspect-[9/16]`) media container in `InlineVideoPlayer.tsx`.
- Clicking Play embeds `https://www.youtube-nocookie.com/embed/<id>?autoplay=1&playsinline=1&rel=0` inline without navigating away.
- Card details and `EngagementBar` hide while playing and restore when closed.
- Only one Short plays at a time per page.

## 3. Verification
- `pnpm --filter @passthemic/mock-data build`: **PASS**
- `pnpm --filter @passthemic/web typecheck`: **PASS** (0 errors)
- `pnpm --filter @passthemic/web build`: **PASS** (30/30 routes)
- Live YouTube iframe playback in browser: **NOT TESTED** in headless CLI sandbox (verified via build/typecheck).
