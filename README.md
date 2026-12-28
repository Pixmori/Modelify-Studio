# Modelify Studio

**Open-source resources, tools, and practical examples for AI fashion photography and e-commerce visuals.**

Modelify Studio is the open-source growth and developer-resource project around [Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_en). It helps developers, designers, and e-commerce teams explore AI-powered fashion photography through reusable resources, practical guides, lightweight tools, and real-world examples.

> **Important:** Modelify.fit is the core product. Modelify Studio is not a second image-generation SaaS and does not aim to rebuild Modelify's hosted generation engine, model library, job infrastructure, or paid product features.

[简体中文](README.zh-CN.md) · [Resources](docs/) · [Release notes](docs/releases/v0.2.0.md) · [Roadmap](docs/ROADMAP.md) · [Growth strategy](docs/GROWTH-STRATEGY.md) · [Contributing](CONTRIBUTING.md)

## Start here: garment case studies and fidelity reviews

### 1. Double-breasted camel wool coat (Modelify.fit showcase)

| Hanger reference | Modelify.fit on-model output |
| :---: | :---: |
| <img src="examples/camel-wool-coat/garment-hanger.jpg" width="230" alt="Double-breasted camel wool coat on a black hanger rack" /> | <img src="examples/camel-wool-coat/on-model-output.jpg" width="230" alt="Male model wearing the double-breasted camel wool coat in a loft studio" /> |

Peak lapels, the 6-button (3×2) layout, chest welt pocket, hip flap pockets, and brushed wool texture held up cleanly. Check buttoning height and switch to a plain studio backdrop if you need Amazon-compliant white main images.

**[Inspect the camel wool coat QA case](examples/camel-wool-coat/README.md)** · **[Open in Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html?case=coat)** · **[Try Outerwear on Modelify](https://modelify.fit/solutions/outerwear-coat-on-model-generator?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_camel_coat)**

### 2. Burgundy satin cowl-neck slip dress (Modelify.fit showcase)

| Hanger reference | Modelify.fit on-model output |
| :---: | :---: |
| <img src="examples/burgundy-satin-dress/garment-hanger.jpg" width="230" alt="Burgundy satin cowl-neck slip dress on a black hanger" /> | <img src="examples/burgundy-satin-dress/on-model-output.jpg" width="230" alt="Model walking in a gallery wearing the burgundy satin slip dress" /> |

Liquid satin sheen, cowl neckline folds, and midi bias-cut hem translated cleanly. Hair covers one spaghetti strap, so confirm strap symmetry and hip drape before publishing.

**[Inspect the satin dress QA case](examples/burgundy-satin-dress/README.md)** · **[Open in Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html?case=dress)** · **[Garment QA Checklist](docs/GARMENT_QA_CHECKLIST.md)**

### 3. Striped T-shirt flat-lay draft (synthetic illustration teaching example)

| Synthetic flat-lay reference | AI-generated on-model draft |
| :---: | :---: |
| <img src="examples/striped-tee-catalog/garment-reference.png" width="230" alt="Illustrated flat-lay reference of a navy T-shirt with three orange stripes and an M7 patch" /> | <img src="examples/striped-tee-catalog/on-model-draft.jpg" width="230" alt="AI-generated model wearing a navy T-shirt with three orange stripes and an M7 patch" /> |

The draft kept the three stripes and M7 patch, but the stripes came out wider and darker, and the sleeves looked tighter. Use it as a catalog draft, not as evidence of exact product fit.

**[Get the images, copyable prompt, and QA checklist](examples/striped-tee-catalog/README.md)** · [Browse prompt recipes](prompts/README.md)

### 4. Blue striped button-down shirt (synthetic photo QA example)

| Synthetic garment reference | Synthetic on-model photo |
| :---: | :---: |
| <img src="examples/blue-striped-shirt/garment-reference.webp" width="230" alt="AI-generated synthetic pale-blue striped button-down shirt flat-lay photo" /> | <img src="examples/blue-striped-shirt/on-model-output.webp" width="230" alt="AI-generated synthetic catalog photo of a model wearing a pale-blue striped button-down shirt" /> |

A teaching example for collar points, button count, chest pockets, stripe spacing, and cuff visibility. These are AI-created photographic teaching examples, not real SKU photos, customer results, or Modelify.fit generations.

**[Read the shirt QA case](examples/blue-striped-shirt/README.md)** · **[Open in Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html?case=shirt)**

### 5. Oatmeal cable-knit sweater (synthetic photo QA example)

| Synthetic garment reference | Synthetic on-model photo |
| :---: | :---: |
| <img src="examples/oatmeal-cable-knit/garment-reference.webp" width="230" alt="AI-generated synthetic oatmeal cable-knit sweater flat-lay photo" /> | <img src="examples/oatmeal-cable-knit/on-model-output.webp" width="230" alt="AI-generated synthetic catalog photo of a model wearing an oatmeal cable-knit sweater" /> |

A teaching example for cable structure, ribbed collar/cuffs/hem, sleeve volume, and the limits of judging yarn texture from generated imagery. These are AI-created teaching images, not real SKU photos, customer results, or Modelify.fit generations.

**[Read the knitwear QA case](examples/oatmeal-cable-knit/README.md)** · **[Open in Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html?case=knitwear)**

## Open-source QA tools (Browser, CLI & MCP)

All tools run locally with **zero API keys**:

- **Browser Fidelity Inspector** — **[Launch in browser](https://pixmori.github.io/Modelify-Studio/inspector.html)** to compare source garments vs. AI outputs side-by-side with synchronized zoom (1×–4×), split slider, and an interactive QA checklist.
- **`garment-check` CLI** ([docs](tools/garment-check/README.md)) — validate PNG/JPEG resolution, file size, aspect ratio, pure-white background compliance, and subject framing for `ai-input`, `shopify`, and `amazon` presets:

  ```bash
  pnpm install
  pnpm --filter @modelify-studio/garment-check build
  node tools/garment-check/dist/cli.js --preset amazon path/to/garment.jpg
  # Batch-check a folder and save a structured JSON report
  node tools/garment-check/dist/cli.js --preset amazon --report reports/amazon-batch.json path/to/images
  ```

  The versioned report includes the selected preset, generation timestamp, pass/fail/warning totals, and per-image findings. `--json` keeps its existing stdout array format; combine it with `--report` to produce both outputs.

- **Fashion MCP Toolkit** ([setup and tool guide](docs/FASHION_MCP.md)) — connect `tools/garment-check/dist/mcp.js` to Claude, Cursor, or Codex over stdio. It exposes `check_garment_images`, `get_garment_qa_rules`, and `generate_fashion_prompt` for local image QA and structured fashion-prompt preparation with zero API keys. For remote generation after local QA, see the [Modelify Agent API v1 (OAuth 2.1 PKCE) integration guide](docs/FASHION_MCP.md#connecting-to-modelify-agent-api-v1-remote-generation).

## What you'll find here

- **Fashion photography resources** — practical guides, visual references, and quality checklists for fashion and e-commerce imagery.
- **Prompt collections** — reusable prompt examples organized by fashion and product-photography use case.
- **Lightweight developer tools** — image preparation and validation utilities that solve useful tasks without duplicating Modelify's generation engine.
- **Examples and workflows** — practical demonstrations for e-commerce scenarios, including Shopify-related workflows where supported.
- **Before-and-after showcases** — examples that explain the workflow and demonstrate what AI fashion photography can achieve.

Content and tools are added incrementally. A resource is only marked available when its files and instructions are present in the repository.

## Try Modelify

Want to turn clothing photos into professional AI model photography without building your own generation stack?

**[Explore Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_en)** — see the product, explore its capabilities, and create fashion imagery.

Modelify is the commercial product. Modelify Studio provides useful open-source resources and examples that help people discover and understand it.

## Project boundaries

Modelify Studio intentionally does **not** rebuild:

- A standalone AI image-generation engine or provider orchestration platform.
- Modelify's hosted generation backend, queues, user accounts, or paid workspace.
- A separate subscription, credits, or billing system.
- A competing self-hosted clone of the Modelify product.

Where a real Modelify API or integration is publicly available, this repository may provide examples that use it. Examples must reflect documented, working interfaces; no fictional API endpoints or SDKs.

## Repository map

| Path | Contents |
| --- | --- |
| docs/ | Guides, tutorials, use cases, and project documentation |
| prompts/ | Reusable fashion and e-commerce prompt resources |
| tools/ | Lightweight image preparation and validation utilities |
| examples/ | Practical examples and integration demonstrations |
| assets/ | Reference images and showcase material |

Some directories may be populated gradually. Check each directory's README for current availability and usage.

## Contributing

Useful contributions include improving guides, adding well-documented prompts, sharing reproducible examples, improving lightweight tools, and reporting issues. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Project links

- **Website:** [Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=readme_en)
- **Repository:** https://github.com/Pixmori/Modelify-Studio
- **Roadmap:** [docs/ROADMAP.md](docs/ROADMAP.md)
- **Growth strategy:** [docs/GROWTH-STRATEGY.md](docs/GROWTH-STRATEGY.md)
- **Project positioning:** [docs/PRODUCT.md](docs/PRODUCT.md)

## License

Apache License 2.0. See [LICENSE](LICENSE).
