# PASS THE MIC — Web Prototype Audit

**Date:** 2026-12-24  
**Scope:** `apps/web` + `packages/mock-data`

## 1. Existing Implementation
- **Framework:** Next.js 15.5.31 App Router, React 19, Tailwind CSS, Lucide React.
- **Brand & Typography:** `#281039` (Deep Purple), `#F00F68` (Magenta), `#F8F6F3` (Ivory), `#FFFFFF` (White); `Space Grotesk`, `Inter`, `Noto Sans Telugu`.
- **Existing Routes:** `/`, `/news`, `/news/[slug]`, `/conversations`, `/people`, `/perspectives`, `/unfiltered`, `/videos`, `/podcasts`, `/search`, `/about`, `/editorial-policy`, `/privacy`, `/terms`, `/login`, `/register`, `/submit-story`, `/bookmarks`, `robots.ts`, `sitemap.ts`.
- **Existing Components:** `Navbar`, `Footer`, `SectionFeed`, `ContentBlockRenderer`, `AdSlot`, `ArticleInteractions`.

## 2. Gaps Identified for Web-Only Interactive Prototype
1. **Authentication:** `/login` and `/register` currently call `localhost:4000` and fail without backend. Need `DemoAuthProvider` with Phone (+91) + simulated `/verify-otp`, Google/Apple demo sign-in, and `localStorage` persistence.
2. **YouTube & Video/Community/Articles:** Missing `YouTubePlayer.tsx`, `/articles`, `/articles/[slug]`, `/videos/[slug]`, `/community`, `/community/[id]`.
3. **User Publishing:** Missing `/create` (`/create/post`, `/create/article`, `/create/video`, `/create/news-tip`) and `/my-content`.
4. **Profile & Personalization:** Missing `/profile`, `/settings`, `/notifications`, and functional `/bookmarks` backed by `localStorage`.
