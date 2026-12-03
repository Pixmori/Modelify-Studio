# Architecture

> **Status: Target design.** This page summarizes the proposed architecture; it does not imply every component is already implemented.

## System overview

Modelify Studio is planned as a TypeScript monorepo with a web application and a separate background worker.

| Component | Responsibility |
| --- | --- |
| Next.js web app | User interface, authentication flows, and application API |
| PostgreSQL | User-scoped application records and asset/job metadata |
| Redis + BullMQ | Background job dispatch and coordination |
| Worker | Provider calls, output processing, and persistence |
| Provider adapters | Vendor-specific API calls, capability mapping, and error normalization |
| S3-compatible storage | Original uploads and generated images |

## Generation lifecycle

1. A signed-in user requests an upload authorization.
2. The server validates the upload constraints.
3. The browser uploads the garment image to configured object storage.
4. The server verifies the object and creates an asset record.
5. The server creates a generation record and queues a job.
6. The worker loads the job and the user's provider configuration.
7. The provider adapter validates model capabilities and submits the generation request.
8. The worker retrieves and validates the result.
9. The worker stores the output and records its metadata.
10. The application exposes the completed result in the workspace.

## Design boundaries

- The application owns user-facing generation concepts and job lifecycle.
- Provider adapters own vendor-specific authentication, request/response formats, and error translation.
- Binary image assets belong in object storage, not PostgreSQL.
- Provider credentials remain server-side and are encrypted at rest when stored.
- Every project, asset, generation, and provider configuration must be scoped to its authenticated owner.
- Retries must account for ambiguous provider submission and billing outcomes.

## Further reading

- [Full architecture specification](../ARCHITECTURE.md)
- [Product definition](../PRODUCT.md)
- [Provider integration contract](../PROVIDERS.md)
