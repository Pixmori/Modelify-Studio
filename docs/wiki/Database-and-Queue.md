# Database and Queue

> **Status: Planned architecture.** PostgreSQL schema, migrations, Redis integration, and BullMQ consumers have not yet been implemented.

## Planned persistence

PostgreSQL is intended to store application records and metadata, including users, provider configuration metadata, projects, assets, and generation jobs. Image binaries belong in S3-compatible object storage.

## Planned background processing

Redis and BullMQ are intended to dispatch long-running generation work to a separate worker process. The web request should create a durable generation record and enqueue work rather than hold an HTTP request open for the entire provider operation.

## Job lifecycle requirements

The implementation should define explicit states, for example queued, processing, succeeded, failed, and cancelled where supported. The exact state machine must be taken from the implemented schema and worker code, not assumed from this outline.

## Reliability requirements

- Validate job ownership before processing.
- Use bounded concurrency and provider-aware rate limits.
- Persist enough state to recover after worker restarts.
- Classify retryable and non-retryable errors.
- Avoid duplicate billable submissions after ambiguous timeouts.
- Make job transitions observable and testable.

The schema and operational runbook will be added after the database and queue milestone lands.
