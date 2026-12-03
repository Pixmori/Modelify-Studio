# Development

## Current status

The repository now contains the initial pnpm workspace, a minimal Next.js web shell, and a placeholder worker entry point. The pnpm lockfile is committed. Database integration, queue consumers, storage integration, and Docker Compose are still in progress. The worker does not process jobs yet, and the web shell is not a functioning generation studio.

## Current local setup

Use Node.js 24 (see `.nvmrc`) and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm typecheck` and `pnpm build` to verify the workspace.

## Queue smoke check

With Redis 7 running locally, run `pnpm --filter @modelify-studio/worker smoke:queue`. The check submits a mock generation job, runs a worker, asserts the returned result, and removes its temporary queue. It connects to `REDIS_URL` or local Redis on port 6379.

## Toolchain

- Node.js 24 (pinned in `.nvmrc`)
- pnpm (pin through the package manager field and lockfile)
- TypeScript
- Next.js
- PostgreSQL
- Redis and BullMQ
- Docker Compose

## Planned local workflow

1. Install the pinned Node.js and pnpm versions.
2. Copy .env.example to .env and generate strong local secrets.
3. Start PostgreSQL, Redis and S3-compatible storage through Docker Compose.
4. Install dependencies using the committed lockfile.
5. Run database migrations.
6. Start the web app and worker.
7. Configure a mock provider for local UI and job-flow testing.
8. Configure a real provider only after reviewing its costs, data handling and API terms.

## Engineering expectations

- Keep TypeScript strict.
- Validate all external input at API boundaries.
- Never trust client-supplied user IDs or storage object keys.
- Keep provider-specific code inside provider adapters.
- Add unit tests for job transitions and provider error mapping.
- Add integration tests for database, queue and storage behavior.
- Add end-to-end coverage for the complete generation path.
- Update docs when behavior or setup changes.
- Never commit .env, credentials, user uploads or generated private assets.
