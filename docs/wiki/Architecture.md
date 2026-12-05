# Repository Architecture

> **Status: Current project direction.** Modelify Studio is a lightweight open-source content and tooling repository, not a second image-generation application.

## Guiding principle

Keep the repository easy to understand, contribute to, and maintain. Modelify.fit owns the hosted generation engine, provider integrations, accounts, jobs, storage, and commercial product experience.

## Repository components

| Component | Purpose | Format |
| --- | --- | --- |
| Guides and docs | Teach practical fashion/e-commerce image workflows | Markdown |
| Prompt resources | Reusable prompt examples with usage notes | Markdown / text |
| Reference assets | Owned or properly licensed visual references | Optimized images |
| Small tools | Image preparation, metadata inspection, validation | Python / TypeScript |
| Examples | Demonstrate verified workflows and integrations | Small standalone examples |
| Showcase | Explain Modelify use cases with accurate examples | Static assets / Markdown |

## Runtime and infrastructure

The repository does not require a database, authentication service, Redis, BullMQ, background worker, or generation backend.

If a richer documentation or showcase site becomes useful, prefer a static site or static export. Add a dependency only when it clearly improves discovery, usability, or contribution without creating a second product to operate.

## Integration boundary

- Modelify is the source of truth for product behavior and API availability.
- Use only officially documented and verified integration interfaces.
- Never commit credentials, customer data, private assets, or internal service details.
- Do not copy proprietary Modelify backend code or rebuild paid features.

## Quality bar

Every tool must have a narrow purpose, documented inputs and outputs, installation instructions, examples, and appropriate tests. Prefer small, complete contributions over broad unfinished frameworks.
