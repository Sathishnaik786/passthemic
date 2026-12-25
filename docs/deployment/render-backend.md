# Render Deployment — Backend API (`apps/backend`)

- **Service Name:** `passthemic-backend`
- **Runtime:** Node.js (`>=20`)
- **Production Branch:** `main`
- **Build Command:** `pnpm install --frozen-lockfile && pnpm --filter @passthemic/backend... build`
- **Start Command:** `pnpm --filter @passthemic/backend start` (`node dist/server.js`)
- **Health Check Path:** `/health`

## Required Environment Variables
- `NODE_ENV=production`
- `DATABASE_URL` (PostgreSQL connection string with SSL)
- `JWT_SECRET` (strong random secret)
- `CORS_ORIGINS` (comma-separated production origins: Web + Admin Netlify URLs)
