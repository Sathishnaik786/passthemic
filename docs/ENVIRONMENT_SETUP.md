# Environment Setup

1. Install Node.js `>=20` and `pnpm >=9`.
2. Start local PostgreSQL & Redis: `docker compose up -d`.
3. Copy `.env.example` to `.env` and fill in local secrets.
4. Install dependencies: `pnpm install`.
5. Build all workspaces: `pnpm build`.
6. Run tests: `pnpm test`.
