# Production Environment Matrix

| Variable | App | Purpose | Required | Visibility |
| :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | `web`, `admin` | Backend API base URL | Optional (prototype) / Required (live) | Public |
| `PORT` | `backend` | HTTP server port (Render injects) | Required | Public |
| `NODE_ENV` | `backend` | Set to `production` | Required | Public |
| `DATABASE_URL` | `backend` | PostgreSQL connection string (SSL) | Required | Secret |
| `JWT_SECRET` | `backend` | JWT signing secret | Required | Secret |
| `CORS_ORIGINS` | `backend` | Allowed Web & Admin origins | Required | Public |
