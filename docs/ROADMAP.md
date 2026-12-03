# Roadmap

This roadmap describes intended work. A checkbox is marked complete only after implementation and acceptance checks exist in the repository.

## Milestone 0 — Repository foundation

- [x] Create the public repository.
- [x] Establish project overview and initial architecture decisions.
- [x] Add Apache-2.0 license and contribution/security guidance.
- [x] Add initial pnpm workspace, pinned toolchain, and web/worker package scaffolds.
- [x] Add CI for dependency installation, TypeScript checks, and the initial web build.
- [ ] Extend CI with formatting, linting, unit/integration tests, and coverage gates.
- [x] Add contribution templates and Dependabot configuration.
- [ ] Add Docker Compose for local dependencies.

## Milestone 1 — First usable generation path

- [x] Add a minimal Next.js web shell.
- [ ] Implement onboarding and application navigation.
- [ ] Authentication and user-scoped data access.
- [ ] PostgreSQL schema and migrations.
- [ ] Redis/BullMQ worker.
- [ ] Secure asset upload and S3-compatible storage.
- [ ] Provider interface and mock provider.
- [ ] First real image provider integration.
- [ ] End-to-end garment image generation.
- [ ] Task status, timeout, retry and idempotency handling.

## Milestone 2 — Studio workspace

- [ ] Generation history and asset library.
- [ ] Model library and model selection.
- [ ] Prompt templates and generation settings.
- [ ] Output inspection and source/output comparison.
- [ ] Download and favorites.

## Milestone 3 — Self-hosting and extensibility

- [ ] Docker production deployment guide.
- [ ] Provider capability discovery and configuration UI.
- [ ] OpenAI image provider.
- [ ] Google Gemini image provider, subject to current API capability verification.
- [ ] Operational health checks and backup guidance.
- [ ] Security review and end-to-end deployment tests.

## Milestone 4 — Public v1.0

- [ ] Complete documentation and screenshots.
- [ ] Stable release and changelog.
- [ ] Verified clean-install guide.
- [ ] Contribution workflow and issue templates.

## Release principle

Roadmap items are plans, not implemented features. README and release notes must describe the actual state of the code, not aspirational functionality.
