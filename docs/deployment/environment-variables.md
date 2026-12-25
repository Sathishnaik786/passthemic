# Environment Variables Reference

## Web (`apps/web`)
- `NEXT_PUBLIC_API_URL` (Required in production, Public): Base URL of `passthemic-backend`.

## Admin (`apps/admin`)
- `NEXT_PUBLIC_API_URL` (Required in production, Public): Base URL of `passthemic-backend`.

## Backend (`apps/backend`)
- `PORT` (Provided by Render, Public): HTTP port.
- `NODE_ENV` (Required, `production`).
- `DATABASE_URL` (Required, Secret): PostgreSQL connection string.
- `JWT_SECRET` (Required, Secret): JWT signing secret.
- `CORS_ORIGINS` (Required, Public): Comma-separated allowed origins (`https://passthemic-web.netlify.app,https://passthemic-admin.netlify.app`).
