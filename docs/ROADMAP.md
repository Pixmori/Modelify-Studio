# 90-Day Roadmap

Modelify Studio is an open-source garment-photography workflow and resource library around [Modelify](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=roadmap).

Our primary goal over the next 90 days is **measurable user activation** — specifically, how many merchants, designers, and developers discover a workflow here and complete their **first successful generation** on Modelify.fit — while building genuinely useful open-source tools and references that earn organic GitHub Stars.

## Completed foundation

- [x] Confirm Modelify.fit as the hosted commercial product and Studio as its open-source workflow & resource hub.
- [x] Publish bilingual `README.md` / `README.zh-CN.md`, `CONTRIBUTING.md`, `SECURITY.md`, and `CODE_OF_CONDUCT.md`.
- [x] Publish initial curated prompt recipes (`prompts/fashion/`: on-model catalog, ghost mannequin, lifestyle, product detail).
- [x] Publish the first illustrative flat-lay-to-on-model draft case with fidelity QA checklist (`examples/striped-tee-catalog/`).
- [x] Remove legacy non-essential worker scaffold and unify `utm_content` attribution across README, Wiki, examples, and GitHub Pages.

## Weeks 1–2 — First real Modelify.fit case & attribution loop

- [ ] Run one licensed real garment (clear stripes or print) end-to-end on Modelify.fit, documenting exact inputs, settings, raw output, failure points, and rework.
- [ ] Feature the real Modelify.fit before-and-after case on both `README.md` / `README.zh-CN.md` and the GitHub Pages hero/showcase (`site/index.html`), linking directly to the matching product workflow (`/flat-lay-to-model`).
- [ ] Verify the end-to-end `utm_content` → signup → `first_generation_completed` attribution path on Modelify.fit (including consent-banner edge cases).
- [ ] Update GitHub repository Topics and Social Preview image, then distribute the real case in targeted e-commerce & developer channels.

**Exit criteria:** Visitors can inspect input/output fidelity in 30 seconds, download sample assets, and land on the matching Modelify.fit scenario with distinct `utm_content` tracking.

## Weeks 3–6 — Garment fidelity library & first zero-key web utility

- [ ] Expand to 3–4 full garment-fidelity cases covering high-drift categories: striped/printed top, denim bottoms, draped dress, and outerwear/ghost mannequin.
- [ ] Distill a reusable **E-commerce Apparel Image QA Checklist** (print accuracy, neckline/collar, fabric texture, fit/drape, background compliance).
- [ ] Ship 1 zero-backend, zero-API-key browser utility on GitHub Pages (e.g., side-by-side **Source vs. Generated Fidelity Inspector** with synchronized zoom) embedded directly from each case page.
- [ ] Walk 3–5 apparel merchants or designers through the workflow with their own garment photos; log exact friction points (pre-upload prep vs. output QA).

**Exit criteria:** At least 3 real merchants complete the workflow with their own product photos, and real friction data determines the first CLI tool.

## Weeks 7–10 — High-signal CLI tool (`tools/`) & v0.2 Release

- [ ] Build and publish 1 focused, tested CLI utility under `tools/` targeting the #1 verified merchant/developer bottleneck:
  - If pre-upload friction dominates: `garment-check` + `garment-prep` (Amazon/Shopify/Etsy main-image compliance checks for RGB 255 white background, framing ratio, resolution, aspect ratio, and batch normalization).
  - If post-generation/workflow friction dominates: a lightweight verification or reproducible Shopify catalog image audit script.
- [ ] Include automated tests, sample inputs, clear `npx` / CLI usage docs, and a terminal demo GIF.
- [ ] Cut a tagged GitHub Release (`v0.2`) and cross-link tools and examples with dedicated `utm_content` tags.

**Exit criteria:** Developers can run the CLI in one command with zero API keys and passing tests; tool output links naturally to the next workflow step.

## Weeks 11–12 — Ecosystem distribution & 90-day review

- [ ] Package the validated `tools/` utility as a lightweight **MCP Server / Agent Skill** for e-commerce apparel image checks and preparation, and submit it to relevant community directories.
- [ ] Review 90-day funnel metrics by `utm_content` (cases vs. web utility vs. CLI vs. MCP): visits → signups → first successful generation → paid conversion.
- [ ] Prune low-impact formats and double down on the highest-converting resource type for the next quarter.

## Out of scope

- Building an independent hosted AI image-generation engine or multi-provider orchestration backend.
- Reimplementing Modelify's user accounts, job queues, billing/credits system, or paid workspace.
- Shipping speculative SDKs or API examples before corresponding public Modelify interfaces exist.

## Release principle

Only mark a resource, case, or tool complete after its files, instructions, and verification are committed. Every example must accurately disclose its source tool, limitations, and observed failure modes.
