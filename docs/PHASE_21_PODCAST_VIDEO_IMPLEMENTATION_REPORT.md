# Phase 21 — User-Supplied Podcast Video Implementation Report

**Date:** 2026-12-24  
**Scope:** `packages/mock-data`, `apps/web`

## 1. Integrated Podcast Videos (`/podcasts`)
1. `Vq4w8JAWjtE` — `https://youtu.be/Vq4w8JAWjtE`
2. `X1a7pY5GNjs` — `https://youtu.be/X1a7pY5GNjs`
3. `w-9tTQZm1Zk` — `https://youtu.be/w-9tTQZm1Zk`
4. `1IxG7ywSNXk` — `https://youtu.be/1IxG7ywSNXk`
5. `xAt1xcC6qfM` — `https://youtu.be/xAt1xcC6qfM`
6. `o-wv_szZ0V0` — `https://youtu.be/o-wv_szZ0V0`
7. `80ETOGyTZhs` — `https://youtu.be/80ETOGyTZhs`
8. `7MjeH-hE9yw` — `https://youtu.be/7MjeH-hE9yw`

## 2. Behaviour & Separation
- All 8 episodes use `https://img.youtube.com/vi/<id>/hqdefault.jpg` thumbnails and 16:9 `InlineVideoPlayer` playback inside `/podcasts` without navigating away.
- `/videos` remains separate with its 9 user-supplied YouTube Shorts.

## 3. Verification
- `pnpm --filter @passthemic/mock-data build`: **PASS**
- `pnpm --filter @passthemic/web typecheck`: **PASS** (0 errors)
- `pnpm --filter @passthemic/web build`: **PASS** (30/30 routes)
- Live browser iframe playback: **NOT TESTED** in headless CLI sandbox.
