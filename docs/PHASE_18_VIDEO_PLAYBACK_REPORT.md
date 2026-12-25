# Phase 18 — Real Playable Video & Podcast Media Report

**Date:** 2026-12-24  
**Scope:** `apps/web`

## 1. Video & Detail Page Integration
- **`/news/[slug]` & `/articles/[slug]`:** Now render `YouTubePlayer` (`youtube-nocookie.com/embed/<id>`) whenever `sourceAttribution` contains a valid YouTube URL.
- **Thumbnails:** Video cards in `/videos` use `https://img.youtube.com/vi/<ytId>/hqdefault.jpg` matched to their corresponding YouTube video IDs.
- **Verification:** `pnpm --filter @passthemic/web typecheck` (**PASS**, 0 errors) and `pnpm --filter @passthemic/web build` (**PASS**, 30/30 routes).
