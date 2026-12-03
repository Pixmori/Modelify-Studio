# Configuration

> **Status: Design guidance.** The full application configuration system and environment variable reference have not yet been implemented. This page intentionally does not invent variable names or default secrets.

## Configuration principles

Modelify Studio is designed to be self-hosted. Each installation should control its own:

- Application URL and runtime settings.
- Authentication and session secrets.
- PostgreSQL connection.
- Redis connection.
- S3-compatible object storage endpoint, bucket, region, and credentials.
- AI provider selection, model, and credentials.
- Upload limits, job timeouts, and worker concurrency.
- Logging and health-check behavior.

The exact variable names, defaults, validation rules, and required/optional status must be documented from the implementation once those modules land.

## Secret handling

- Keep local environment files out of Git.
- Never use a `NEXT_PUBLIC_` variable for a provider secret or encryption key.
- Use strong, unique secrets per installation.
- Restrict access to environment files and deployment secret stores.
- Redact authorization headers, API keys, signed URLs, and sensitive request data from logs.
- Rotate credentials after suspected exposure.

## AI provider credentials

Provider keys must be used server-side by the web backend or worker. They must never be returned to the browser. A provider should only be described as supported after its adapter and contract tests are implemented.

See [AI Provider Integration](../PROVIDERS.md).

## Configuration reference

A complete reference will be added after the application configuration schema is implemented. Until then, consult the source code and do not assume undocumented environment variables exist.
