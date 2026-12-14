# Fashion MCP Toolkit

Modelify Studio's local MCP server exposes deterministic garment-image QA and fashion-workflow helpers. It does not generate images, call a hosted model, or send local files to a third party.

## Available tools

### `check_garment_images`

Inspect local PNG/JPEG files or a directory using one of the repository's heuristic presets:

- `ai-input`: checks baseline image suitability before an AI try-on workflow.
- `shopify`: applies the repository's e-commerce image heuristics.
- `amazon`: applies the repository's white-background and framing heuristics.

The server accepts up to 20 input paths and processes up to 100 images per call. A single image larger than 50 MB is rejected as a safety limit. The analyzer reports resolution, file size, aspect ratio, border-white ratio, and estimated framing.

**Important:** these are project heuristics, not official marketplace certification or a guarantee that a listing will be accepted. The white-background and framing checks are approximations, not semantic image understanding.

### `get_garment_qa_rules`

Return the thresholds and measurement notes for one preset, or all presets when omitted. Use this before explaining why an image passed or failed.

### `generate_fashion_prompt`

Build a reusable fashion-photo prompt from structured, user-supplied garment attributes. Optional fields include color, material, silhouette, construction details, scene, model direction, output purpose, and things to avoid.

This tool is intentionally deterministic and requires no API key. It does **not** inspect an image, infer missing garment attributes, or call an image-generation provider. The caller should provide known product details and a reference image to the downstream generation service.

## Local setup

From the repository root:

```bash
pnpm install
pnpm --filter @modelify-studio/garment-check build
```

## MCP client configuration

The server uses stdio. Configure your MCP client to launch the compiled entry point from an absolute path:

```json
{
  "mcpServers": {
    "modelify-fashion": {
      "command": "node",
      "args": ["/absolute/path/to/Modelify-Studio/tools/garment-check/dist/mcp.js"]
    }
  }
}
```

Restart the MCP client after changing its configuration. Keep the server local and only pass image paths that the user has explicitly selected for inspection. The server runs with the operating-system permissions of the launching user.

## Tests

```bash
pnpm --filter @modelify-studio/garment-check test
pnpm --filter @modelify-studio/garment-check typecheck
```

## Roadmap boundary

The first MCP toolkit release is local-first and zero-key. Image understanding with a vision model, remote HTTP transport, authentication, task orchestration, and a multi-step Fashion Agent are later phases. No fictional Modelify API endpoints are assumed.

After preparing input images, users can continue to [Modelify](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=fashion_mcp) and review outputs in the [Garment Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html).
