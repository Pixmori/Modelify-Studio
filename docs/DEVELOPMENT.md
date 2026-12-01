# Development

## Current status

The repository is at the documentation and project-foundation stage. The executable application workspace, dependency lockfile and Docker Compose environment have not yet been added. Do not treat the commands below as available until the corresponding milestone is implemented.

## Planned toolchain

- Node.js LTS (pin the exact supported version before implementation)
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
