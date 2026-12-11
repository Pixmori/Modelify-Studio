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

- [x] Run real garments end-to-end on Modelify.fit (`examples/camel-wool-coat/` & `examples/burgundy-satin-dress/`), documenting observed fidelity and QA checks.
- [x] Feature the real Modelify.fit before-and-after cases on `README.md` / `README.zh-CN.md` and the GitHub Pages showcase (`site/index.html`).
- [ ] Verify the end-to-end `utm_content` → signup → `first_generation_completed` attribution path on Modelify.fit (including consent-banner edge cases).
- [x] Complete GitHub repository Topics and Social Preview image.
- [ ] Distribute the real cases in targeted e-commerce and developer channels, then record referral and activation results.

**Exit criteria:** Visitors can inspect input/output fidelity in 30 seconds, download sample assets, and land on the matching Modelify.fit scenario with distinct `utm_content` tracking.

## Weeks 3–6 — Garment fidelity library & first zero-key web utility

- [x] Expand to 5 garment-fidelity cases covering outerwear, draped satin dress, striped tee, button-down shirt, and cable-knit sweater (`examples/`). The shirt and knitwear additions are explicitly AI-created photorealistic synthetic QA teaching images, not Modelify generations.
- [x] Publish a responsive visual case gallery on GitHub Pages with category and provenance filters (`site/index.html`); distinguish two Modelify.fit showcases from three synthetic QA examples.
- [x] Publish a reusable case-study template and evidence-based review method (`examples/CASE_STUDY_TEMPLATE.md`, `docs/CASE_STUDY_METHOD.md`).
- [x] Distill a reusable **E-commerce Apparel AI Image QA Checklist** (`docs/GARMENT_QA_CHECKLIST.md`).
- [x] Ship 1 zero-backend, zero-API-key browser utility on GitHub Pages (`site/inspector.html`: side-by-side & split-slider **Garment Fidelity Inspector** with synchronized zoom, interactive QA checklist, and five built-in case presets).
- [ ] Walk 3–5 apparel merchants or designers through the workflow with their own garment photos; log exact friction points (pre-upload prep vs. output QA).

**Exit criteria:** At least 3 real merchants complete the workflow with their own product photos, and real friction data determines the first CLI tool.

## Weeks 7–10 — High-signal CLI tool (`tools/`) & v0.2 Release

- [x] Build and publish 1 focused, tested CLI utility under `tools/` (`tools/garment-check`: Amazon/Shopify/AI-input resolution, file size, aspect ratio, pure-white background, and framing validation with zero API keys).
- [x] Include automated tests (`pnpm --filter @modelify-studio/garment-check test`), sample inputs, and CLI usage docs.
- [x] Publish tagged GitHub Release `v0.2.0` and cross-link tools and examples with dedicated `utm_content` tags.
- [x] Add refreshed five-case release notes at [`docs/releases/v0.2.0.md`](releases/v0.2.0.md); the existing GitHub Release description still needs to be manually replaced with this canonical copy.

**Exit criteria:** Developers can run the CLI in one command with zero API keys and passing tests; tool output links naturally to the next workflow step.

## Weeks 11–12 — Ecosystem distribution & 90-day review

- [x] Publish `v0.2.0` and complete the five-case visual gallery on GitHub Pages. The remaining priority is now distribution, first-generation attribution, and evidence from real merchant workflows.

- [x] Package the validated `tools/` utility as a lightweight **MCP Server** (`tools/garment-check/src/mcp.ts`, exposing `check_garment_images`) for AI IDEs and submit it to relevant community directories.
- [ ] Review 90-day funnel metrics by `utm_content` (cases vs. web utility vs. CLI vs. MCP): visits → signups → first successful generation → paid conversion.
- [ ] Prune low-impact formats and double down on the highest-converting resource type for the next quarter.

## Out of scope

- Building an independent hosted AI image-generation engine or multi-provider orchestration backend.
- Reimplementing Modelify's user accounts, job queues, billing/credits system, or paid workspace.
- Shipping speculative SDKs or API examples before corresponding public Modelify interfaces exist.

## Current maintenance notes

- Keep dependency updates flowing through Dependabot; merge only after CI passes. Next.js `16.5.0` was merged after the repository CI passed.
- The mirror workflow succeeds on main, but a Dependabot branch run failed credential validation because repository secrets are not exposed to Dependabot-triggered workflows. The workflow now skips mirror jobs for `dependabot[bot]`; ordinary branch and main mirror runs continue normally. Never print or commit token values.
- Older merged feature branches remain on the remote; prune them when branch-deletion access is available. The currently listed stale refs are `chore/remove-unused-case-svg`, `docs/add-v020-release-notes`, `docs/chinese-readme-photo-copy`, `docs/readme-release-and-case-copy`, `docs/refresh-current-case-count-and-roadmap`, `docs/refresh-photo-case-copy`, `docs/update-readme-photo-assets`, `fix/pages-unique-artifact-name`, `fix/showcase-real-photo-assets`, and `growth/inspector-seo-cleanup`. Keep `main`; verify each branch is no longer needed before deletion.
- The canonical five-case release copy is now maintained at [`docs/releases/v0.2.0.md`](releases/v0.2.0.md). The published GitHub Release description remains stale (three cases) and must be updated separately; this repository connection cannot edit an existing Release.

## Release principle

Only mark a resource, case, or tool complete after its files, instructions, and verification are committed. Every example must accurately disclose its source tool, limitations, and observed failure modes.
