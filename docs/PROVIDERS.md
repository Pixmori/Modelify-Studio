# Modelify Product Integrations

## Scope

Modelify Studio does not build or maintain a separate AI provider adapter layer. Provider integrations, image generation, job orchestration, and related production infrastructure belong to the Modelify core product.

This document defines how Studio may describe or demonstrate Modelify integrations without inventing capabilities.

## Rules for examples

- Use only API endpoints, SDKs, webhooks, or integration mechanisms documented by Modelify and available to the intended audience.
- Do not invent endpoint paths, request schemas, authentication methods, SDK packages, or environment variables.
- Do not publish private API keys, customer data, internal service URLs, or proprietary implementation details.
- Clearly label mockups and conceptual diagrams as illustrative.
- Link to the current official Modelify documentation or product page for capability, pricing, and availability details.
- Keep examples small and focused on helping a developer or merchant understand a real use case.

## When a public API becomes available

An integration example may be added after confirming:
1. The API or integration is officially documented and accessible.
2. Authentication and permission requirements are understood.
3. Request and response schemas are verified.
4. Rate limits, errors, and usage costs are described accurately.
5. The example has been tested against a supported environment.
6. Secrets are loaded from local environment configuration and never committed.

## Current status

Modelify exposes its hosted **Agent API v1** via OAuth 2.1 Authorization Code + PKCE (`https://modelify.fit/.well-known/oauth-authorization-server` and `/api/agent/v1/*`; see [Fashion MCP Toolkit](FASHION_MCP.md#connecting-to-modelify-agent-api-v1-remote-generation) for the verified integration flow). This repository does not provide a standalone provider hub or competing generation backend. Check the official [Modelify website](https://modelify.fit) for current product capabilities.
