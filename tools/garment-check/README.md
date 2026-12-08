# garment-check

Zero-API-key CLI to validate garment images before uploading them to AI virtual try-on workflows or e-commerce marketplaces (Amazon, Shopify).

## What it checks

- **Resolution & longest edge** (`ai-input >= 512px`, `shopify >= 800px`, `amazon >= 1000px`)
- **File size & aspect ratio**
- **Pure-white background compliance** (samples image borders for RGB >= 245 under `amazon` preset)
- **Garment framing ratio** (estimates non-white subject coverage along the longest axis)

## Usage

From the `Modelify-Studio` repository root:

```bash
pnpm install
pnpm --filter @modelify-studio/garment-check build
pnpm --filter @modelify-studio/garment-check exec garment-check --preset ai-input examples/camel-wool-coat/garment-hanger.jpg
```

Check an entire folder as JSON:

```bash
pnpm --filter @modelify-studio/garment-check exec garment-check --preset amazon --json examples/camel-wool-coat
```

## Presets

| Preset | Min longest edge | White background required | Min framing ratio |
| --- | --- | --- | --- |
| `ai-input` (default) | 512 px (1024 px recommended) | No | 25% |
| `shopify` | 800 px (1500 px recommended) | No | 30% |
| `amazon` | 1000 px (1600 px recommended) | Yes (border >= 85% white) | 75% |

## MCP Server (Claude / Cursor / Codex)

`garment-check` also ships a stdio MCP server exposing the `check_garment_images` tool:

```json
{
  "mcpServers": {
    "modelify-garment-check": {
      "command": "node",
      "args": ["/absolute/path/to/Modelify-Studio/tools/garment-check/dist/mcp.js"]
    }
  }
}
```

## Tests

```bash
pnpm --filter @modelify-studio/garment-check test
```

## Next step

Once your input image passes validation, turn it into an on-model catalog shot on **[Modelify.fit](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=cli_garment_check)** and verify the output in the **[Garment Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html)**.
