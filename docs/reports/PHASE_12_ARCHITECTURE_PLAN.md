# Phase 12 Architecture Plan (Frontend-Only Prototype)

1. **Centralized Mock-Data Layer:**
   - Keep `MOCK_ARTICLES`, `MOCK_CATEGORIES`, `MOCK_USERS`, `MOCK_COMMENTS`, `MOCK_ADS`, `MOCK_ANALYTICS` in dedicated `lib/mock-data.ts` modules, separate from UI components.
2. **Demo Authentication & Role Switching:**
   - Provide a simulated `DemoAuthProvider` (labelled as prototype-only) supporting Reader, Contributor, Journalist, Fact Checker, Editor, Admin, and Super Admin roles with `resetDemoData()`.
3. **Phase 13 Implementation Plan:**
   - Wire `MOCK_ARTICLES` fallback into `apps/mobile/src/lib/api.ts`.
   - Add interactive mock CRUD & role-switcher to `apps/admin`.
   - Add interactive bookmarks, comments, and demo login persistence to `apps/web`.
