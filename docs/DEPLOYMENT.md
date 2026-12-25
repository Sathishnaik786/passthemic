# Deployment Guide

## 1. Database (Supabase PostgreSQL)
- Provision Supabase PostgreSQL and set `DATABASE_URL` and `DIRECT_URL`.
- Run migrations: `pnpm --filter @passthemic/database db:migrate`.

## 2. Backend (`apps/backend`)
- Build Docker image: `docker build -t passthemic-backend .`
- Configure environment variables from `.env.example` (never commit `.env`).
- Health check endpoint: `GET /health`.

## 3. Public Website (`apps/web`) & Admin CMS (`apps/admin`)
- Deploy to Next.js hosting (Vercel / Node.js container) with `NEXT_PUBLIC_API_URL` pointing to the backend `/api/v1`.

## 4. Mobile (`apps/mobile`)
- Configure `EXPO_PUBLIC_API_URL` and build iOS/Android binaries using `eas build`.
