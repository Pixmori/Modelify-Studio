# Product Definition

## Summary

Modelify Studio is an independent, self-hostable AI fashion photography workspace for e-commerce. It helps a user provide garment imagery, choose a fashion-model direction, configure image-generation options, and manage resulting assets.

A running installation must not require a Modelify.fit account, API, database, or hosted service.

## Target users

- Independent e-commerce merchants who need product imagery.
- Fashion teams and creative studios producing catalog assets.
- Developers who want to self-host or extend an AI fashion image workflow.

## Product principles

1. **Independent by default:** no dependency on Modelify's commercial infrastructure.
2. **Provider-neutral:** AI vendors are accessed through server-side adapters.
3. **Self-hostable:** deployment and configuration are documented and reproducible.
4. **User-owned data:** source images, outputs, and credentials belong to the installation's users.
5. **Honest capability reporting:** UI controls reflect the selected provider/model capabilities.
6. **Reliable jobs:** generation is asynchronous, observable, recoverable, and safe against accidental duplicate submissions.

## MVP scope

### Included

- User authentication and account isolation.
- Initial setup flow for storage and AI provider configuration.
- Garment image upload and asset records.
- Fashion model/style selection using a curated built-in catalog.
- Prompt assembly and generation settings.
- Provider adapter interface with capability discovery.
- At least one real image-generation integration and a mock provider for development.
- Background generation jobs with progress/status, failure handling, and retry policy.
- Generated-image storage and workspace history.
- Download of generated assets.
- Docker Compose deployment for a single-host installation.

### Explicitly out of MVP

- Hosted multi-tenant SaaS billing or credits.
- Public community prompt marketplace.
- Kubernetes deployment.
- Multi-region or horizontally distributed orchestration.
- Full campaign automation and complex visual workflow editor.
- Guaranteed garment identity preservation. Results depend on the selected model and input images; this is a quality goal to evaluate, not a promise.

## Primary user journey

1. An administrator starts the application and completes initial setup.
2. The administrator configures an AI provider and object storage.
3. A user signs in and uploads a garment image.
4. The user chooses a model/style and supported generation options.
5. The application validates the request against provider capabilities.
6. A generation job is queued and processed by a worker.
7. The result is stored as an asset and associated with the generation.
8. The user reviews, compares, and downloads the output.

## MVP acceptance criteria

- A clean installation can be started using the documented deployment path.
- A user can authenticate and only access their own private records.
- A provider can be configured without exposing credentials to the browser.
- A garment image can be uploaded to configured storage.
- A generation request can be queued, processed, and represented by durable job state.
- A successful output is persisted and displayed in the workspace.
- Provider failures are visible and do not leave jobs stuck indefinitely.
- The mock provider supports UI and job-flow development without paid API usage.
- Automated tests cover authorization boundaries and the critical generation lifecycle.

## Non-functional requirements

- Secrets must never be committed or returned to client-side code.
- Uploads must be validated by type and size; file names are not trusted.
- Provider requests need bounded timeouts and classified errors.
- Job processing must be idempotent where practical.
- Storage object keys must be distinct from expiring signed URLs.
- Database migrations must be versioned and repeatable.
- The application must expose health checks for web, worker, database, and queue dependencies.
