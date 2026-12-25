# Netlify Deployment — Admin CMS (`apps/admin`)

- **Site Name:** `passthemic-admin`
- **Production Branch:** `main`
- **Base Directory:** `apps/admin`
- **Build Command:** `pnpm --filter @passthemic/admin... build`
- **Publish Directory:** `.next`
- **Node Version:** `20`
- **Plugin:** `@netlify/plugin-nextjs`

## Required Environment Variables
- `NEXT_PUBLIC_API_URL` — Production backend URL (e.g. `https://passthemic-backend.onrender.com`)
