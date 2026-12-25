# Final Deployment Gate (Phases 11–14)

## Application Readiness Classification

| Application | Target | Classification | Notes |
| :--- | :--- | :--- | :--- |
| Public Web (`apps/web`) | Netlify (`passthemic-web`) | **READY FOR PRIVATE PREVIEW** | `next build` passes (31/31 routes); configure `NEXT_PUBLIC_API_URL` in Netlify if connecting to live backend |
| Admin CMS (`apps/admin`) | Netlify (`passthemic-admin`) | **BLOCKED (Public Production)** / **READY FOR PRIVATE PREVIEW** | Uses frontend-only `DEMO_PASSWORD` in `apps/admin/src/lib/rbac.ts`; must be replaced with backend JWT/session auth before public production |
| Backend API (`apps/backend`) | Render (`passthemic-backend`) | **READY FOR PRIVATE PREVIEW** | `tsc` build passes; `/health` endpoint present; requires `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGINS` in Render |

## Manual Pre-Deployment Steps
1. Set `DATABASE_URL`, `JWT_SECRET`, and `CORS_ORIGINS` in Render for `passthemic-backend`.
2. Set `NEXT_PUBLIC_API_URL` in Netlify for `passthemic-web` and `passthemic-admin`.
3. Replace `DEMO_PASSWORD` in `apps/admin` with backend authentication before opening `passthemic-admin` to public production traffic.

## Rollback Plan
- **Netlify:** Roll back to the previous published deploy in the Netlify Deploys dashboard.
- **Render:** Roll back to the previous successful deploy in the Render Service Events dashboard.
