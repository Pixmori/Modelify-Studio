# Docker Deployment

> **Status: Planned.** A Docker Compose deployment is a project goal, but the Compose files and production deployment workflow have not yet been implemented or verified. Do not use this page as a production deployment recipe.

## Intended deployment shape

The initial self-hosted deployment is designed for a single host with separate services:

| Service | Purpose |
| --- | --- |
| Web | Next.js application and user-facing API |
| Worker | Background generation and image processing |
| PostgreSQL | Application records and job metadata |
| Redis | Background job coordination |
| S3-compatible storage | Original garment images and generated assets |

A deployment may use managed PostgreSQL, Redis, or object storage instead of running every dependency locally, once those integrations are implemented.

## Planned deployment flow

1. Obtain a tagged release or checkout a supported commit.
2. Create a private environment file from the documented example.
3. Generate unique secrets and configure storage.
4. Configure at least one supported AI provider, if generation is required.
5. Start the services using the verified Compose configuration.
6. Apply database migrations.
7. Check web, worker, database, queue, and storage health.
8. Complete initial setup and run a test generation.

## Production considerations

- Terminate TLS at a trusted reverse proxy.
- Keep PostgreSQL and Redis private to the deployment network.
- Persist database and object-storage data using durable volumes or managed services.
- Back up PostgreSQL and object storage and test restoration.
- Rotate application and provider secrets.
- Set upload size limits and monitor disk/object-storage usage.
- Monitor worker failures, provider rate limits, and queue depth.
- Keep provider credentials out of browser-visible configuration.

## Availability checklist

The deployment guide can be considered ready only when a fresh installation has been tested from a clean checkout and the following are documented:

- [ ] Supported Docker and Compose versions.
- [ ] Complete environment variable reference.
- [ ] Compose services and persistent volumes.
- [ ] Migration and upgrade procedure.
- [ ] Reverse-proxy and TLS example.
- [ ] Backup and restore procedure.
- [ ] Health checks and troubleshooting.
- [ ] Clean-install smoke test.
