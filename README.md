# Modelify Studio

**An open-source AI fashion photography studio for e-commerce.**

Modelify Studio is being built as a self-hostable workspace for turning garment images into fashion-model photography with configurable AI image providers. It is an independent project: a running installation must not depend on Modelify.fit.

> **Project status: Early development.** The repository is being rebuilt from an empty starting point. Features described in the roadmap are planned unless the code and documentation explicitly say otherwise. The first milestone focuses on the application foundation and a reliable end-to-end image-generation path.

[简体中文](README.zh-CN.md) · [Roadmap](docs/ROADMAP.md) · [Wiki / User Guides](docs/wiki/Home.md) · [Contributing](CONTRIBUTING.md)

## Goals

- Run independently with Docker Compose.
- Let each installation configure its own AI provider credentials.
- Upload and manage source garment images and generated assets.
- Generate fashion imagery through a provider-neutral server-side interface.
- Track asynchronous generation jobs and recover from failures.
- Keep user data and provider secrets isolated and protected.

## Planned capabilities

- **Generation Studio** — garment upload, model selection, generation settings and results.
- **Provider integrations** — adapters for mature image-generation services, beginning with OpenAI and Google Gemini where their APIs and model capabilities support the requested workflow.
- **Worker queue** — background processing, status tracking, retry handling and idempotency.
- **Workspace** — generation history, asset organization, favorites and downloads.
- **Inspection** — compare source garments with generated outputs.
- **Self-hosting** — documented Docker-based deployment.

These are project goals, not claims that every feature is available today. See [the roadmap](docs/ROADMAP.md).

## Architecture direction

The initial architecture is a TypeScript application with a Next.js web app, a separate background worker, PostgreSQL, Redis/BullMQ, and S3-compatible object storage. AI integrations live behind provider adapters so the UI and job system do not depend on a single vendor.

See [Architecture](docs/ARCHITECTURE.md) for the current design decisions and [Development](docs/DEVELOPMENT.md) for the planned local workflow.

## Getting started

The repository includes a Next.js web shell, a worker scaffold, and a committed pnpm lockfile. Install with `pnpm install --frozen-lockfile` and start the web shell with `pnpm dev`. Database, queue processing, storage, and Docker Compose are still in progress. See [Development](docs/DEVELOPMENT.md) for the current status.

For now, contributors can review the design documents and help shape the project:

- [Roadmap](docs/ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## License

Modelify Studio is released under the [Apache License 2.0](LICENSE).

## Project relationship

Modelify Studio is an independent open-source project. It may link to [Modelify](https://modelify.fit) as a related commercial product, but core Studio functionality is intended to work without a Modelify account or hosted Modelify service.
