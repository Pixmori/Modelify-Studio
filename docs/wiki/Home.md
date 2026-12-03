# Modelify Studio Wiki

Welcome to the Modelify Studio documentation.

Modelify Studio is an independent, open-source, self-hosted AI fashion photography studio for e-commerce. This wiki is the user-facing guide. It complements the engineering specifications in the repository's `docs/` directory.

> **Development status:** Early development. Some pages describe planned workflows, not features that can be used today. Each page labels its status explicitly. Do not treat planned setup steps as working commands until the corresponding implementation is merged and tested.

## Start here

### Getting started

- [Installation](Installation) — current prerequisites and installation status.
- [Docker Deployment](Docker-Deployment) — planned self-hosted deployment path.
- [Configuration](Configuration) — configuration principles and current availability.

### Using the Studio

- [Generation Studio](Generation-Studio) — planned garment-to-fashion-image workflow.
- [Model Library](Model-Library) — planned model and style selection.
- [Workspace](Workspace) — planned asset and generation-history management.
- [Prompt Guide](Prompt-Guide) — prompt design guidance and future template workflow.

### Developers

- [Architecture](Architecture) — system components and generation lifecycle.
- [AI Provider Integration](AI-Provider-Integration) — provider adapter expectations.
- [Database and Queue](Database-and-Queue) — planned persistence and background processing.
- [Contributing](Contributing) — how to contribute safely.

## Project links

- [Source repository](https://github.com/pixmori/Modelify-Studio)
- [README](../../README.md)
- [Roadmap](../ROADMAP.md)
- [Product definition](../PRODUCT.md)
- [Architecture specification](../ARCHITECTURE.md)
- [Provider integration contract](../PROVIDERS.md)
- [Development notes](../DEVELOPMENT.md)
- [Contributing guide](../../CONTRIBUTING.md)
- [Security policy](../../SECURITY.md)

## Language

The source documentation is maintained in English first. Simplified Chinese guides may be added alongside as the content stabilizes.

## Documentation rule

When a feature, command, environment variable, or deployment behavior changes, update the relevant wiki page in the same change. Clearly distinguish implemented behavior from planned design, and never document an unverified command as working.
