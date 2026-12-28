# garment-check

Zero-API-key CLI and local MCP toolkit for checking garment images and preparing fashion-photography workflows.

## What it checks

- **Resolution & longest edge** (`ai-input >= 512px`, `shopify >= 800px`, `amazon >= 1000px`)
- **File size & aspect ratio**
- **Pure-white background heuristic** (samples image borders for RGB >= 245 under the `amazon` preset)
- **Garment framing estimate** (estimates non-white subject coverage along the longest axis)

The white-background and framing checks are image heuristics, not semantic image segmentation or official marketplace certification.

## CLI usage

From the `Modelify-Studio` repository root:

```bash
pnpm install
pnpm --filter @modelify-studio/garment-check build
pnpm --filter @modelify-studio/garment-check exec garment-check --preset ai-input examples/camel-wool-coat/garment-hanger.jpg
```

Check a folder and print per-image results as JSON:

```bash
pnpm --filter @modelify-studio/garment-check exec garment-check --preset amazon --json examples/camel-wool-coat
```

Save a versioned batch report with run metadata and aggregate counts:

```bash
pnpm --filter @modelify-studio/garment-check exec garment-check --preset amazon --report reports/amazon-batch.json examples/camel-wool-coat
```

The saved report includes:

- `schemaVersion` and an ISO-8601 `generatedAt` timestamp.
- The selected preset.
- A `summary` with total, passed, failed, and warning-finding counts.
- The full per-image reports and individual rule findings.

Use `--json --report <file>` to save the structured report and keep the existing per-image JSON array on stdout for scripts that already consume it. The CLI creates missing report directories and refuses to overwrite an input image.

## Presets

| Preset | Min longest edge | White background required | Min framing ratio |
| --- | --- | --- | --- |
| `ai-input` (default) | 512 px (1024 px recommended) | No | 25% |
| `shopify` | 800 px (1500 px recommended) | No | 30% |
| `amazon` | 1000 px (1600 px recommended) | Yes (border >= 85% white) | 75% |

These are Modelify Studio project defaults. They are not official marketplace rules and do not guarantee listing acceptance; always verify the latest platform requirements.

## Fashion MCP Toolkit (Claude / Cursor / Codex)

The stdio MCP server now exposes three local tools:

| Tool | Purpose |
| --- | --- |
| `check_garment_images` | Inspect user-selected local PNG/JPEG files with the presets above. |
| `get_garment_qa_rules` | Return preset thresholds and explain measurement limitations. |
| `generate_fashion_prompt` | Assemble a reusable fashion-photo prompt from supplied garment attributes. |

The toolkit is deterministic and zero-key. It does not inspect image content with a vision model and does not call an image-generation provider. The prompt tool only uses attributes supplied by the caller; it does not invent missing product facts.

### Build

```bash
pnpm install
pnpm --filter @modelify-studio/garment-check build
```

### MCP client configuration

Configure your MCP client to launch the compiled entry point using an absolute path:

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

The server uses local stdio transport and runs with the operating-system permissions of the launching user. Only pass image paths that the user has explicitly selected for inspection. For image checks, the server accepts up to 20 input paths, processes up to 100 images per call, and rejects individual images larger than 50 MB.

See the complete [Fashion MCP Toolkit guide](../../docs/FASHION_MCP.md) for tool inputs, limitations, and setup notes.

## Tests

```bash
pnpm --filter @modelify-studio/garment-check test
pnpm --filter @modelify-studio/garment-check typecheck
```

## Next step

Once your input image is ready, turn it into an on-model catalog shot on **[Modelify.fit](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=cli_garment_check)** and verify the output in the **[Garment Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html)**.
