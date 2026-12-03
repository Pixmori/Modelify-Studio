# Installation

> **Status: Not ready for a complete installation.** The repository currently contains an initial Next.js web shell, a pnpm workspace, and a placeholder worker entry point. A complete self-hosted environment is still being implemented.

## Current repository state

Available:

- Initial Next.js web shell under `apps/web`.
- pnpm workspace configuration.
- TypeScript base configuration.
- Worker package scaffold; it does not consume jobs.

Not yet available as a verified end-to-end setup:

- Committed pnpm lockfile.
- PostgreSQL schema and migrations.
- Redis/BullMQ consumers.
- S3-compatible storage integration.
- Docker Compose environment.
- Authentication and a functioning generation workflow.

## Planned prerequisites

The intended local environment will use:

- Node.js version pinned by the repository.
- pnpm version pinned by the root package manifest.
- Docker Engine and Docker Compose for local infrastructure.
- PostgreSQL, Redis, and S3-compatible object storage.
- An AI provider key only when testing a real provider.

Exact supported versions will be confirmed by the committed lockfile and CI.

## Current development preview

The web application scaffold can be explored by installing dependencies from the repository root and running the root development script, subject to the current package registry and toolchain being available:

```bash
pnpm install
pnpm dev
```

This starts only the initial web shell. It does not provide authentication, persistence, uploads, a job queue, or AI image generation.

## When the full installation guide is ready

This page will be updated with a clean-install procedure verified from a fresh checkout, including dependency installation, environment setup, database migration, service startup, health checks, and a smoke test.

## Related documentation

- [Development](../DEVELOPMENT.md)
- [Architecture](../ARCHITECTURE.md)
- [Roadmap](../ROADMAP.md)
