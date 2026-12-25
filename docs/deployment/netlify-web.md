# Netlify Deployment — Public Web (`apps/web`)

- **Site Name:** `passthemic-web`
- **Production Branch:** `main`
- **Base Directory:** `apps/web`
- **Build Command:** `pnpm --filter @passthemic/web... build`
- **Publish Directory:** `.next`
- **Node Version:** `20`
- **Plugin:** `@netlify/plugin-nextjs`

## Required Environment Variables
- `NEXT_PUBLIC_API_URL` — Production backend URL (e.g. `https://passthemic-backend.onrender.com`)
