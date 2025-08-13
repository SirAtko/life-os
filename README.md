# Life OS

Local-first personal assistant (React + Vite + Tauri) with Prisma/SQLite.

## Quick start (Codespaces / Dev Container)

1. Open in GitHub Codespaces or VS Code Dev Containers. The container installs pnpm and dependencies automatically.
2. Prisma client is generated and SQLite is configured at `packages/db/.env`.
3. Start desktop dev:

```
pnpm dev
```

## Local setup (Node 20 + pnpm)

```
npm i -g pnpm@8
pnpm install
echo DATABASE_URL="file:./dev.db" > packages/db/.env
pnpm --filter @life-os/db generate
pnpm dev
```


