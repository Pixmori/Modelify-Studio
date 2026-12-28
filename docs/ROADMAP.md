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
- [Deferred] End-to-end `utm_content` → signup → `first_generation_completed` attribution validation is outside the current maintenance scope; no PostHog validation is planned.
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
- [x] Add refreshed five-case release notes at [`docs/releases/v0.2.0.md`](releases/v0.2.0.md) and publish the same canonical copy in the GitHub Release description.

**Exit criteria:** Developers can run the CLI in one command with zero API keys and passing tests; tool output links naturally to the next workflow step.

## Weeks 11–12 — Ecosystem distribution & 90-day review

- [x] Publish `v0.2.0` and complete the five-case visual gallery on GitHub Pages. The remaining priority is now distribution, first-generation attribution, and evidence from real merchant workflows.

- [x] Package the validated `tools/` utility as a local **Fashion MCP Toolkit** (`tools/garment-check/src/mcp.ts`) for AI IDEs, exposing `check_garment_images`, `get_garment_qa_rules`, and `generate_fashion_prompt` over stdio.
- [Deferred] Review 90-day funnel metrics by `utm_content` (cases vs. web utility vs. CLI vs. MCP). This analytics work is intentionally excluded from the current maintenance plan.
- [ ] Prune low-impact formats and double down on the highest-converting resource type for the next quarter.


## Fashion MCP Toolkit — local-first expansion

- [x] Extend the existing stdio MCP server with deterministic QA-rule lookup and structured fashion-prompt generation.
- [x] Add bounded input validation for image paths, file counts, and file sizes.
- [x] Document tool schemas, setup, and the limits of heuristic QA checks in [`docs/FASHION_MCP.md`](FASHION_MCP.md).
- [x] Keep the first expansion zero-key and local; no image content is sent to a third-party model.
- [Deferred] Vision-based garment understanding and generated-image comparison require an explicitly configured multimodal provider and belong to a later Agent phase.
- [Deferred] Remote HTTP MCP, authentication, and hosted task orchestration are later deployment work, not part of the local toolkit.

## Out of scope

- Building an independent hosted AI image-generation engine or multi-provider orchestration backend.
- Reimplementing Modelify's user accounts, job queues, billing/credits system, or paid workspace.
- Shipping speculative SDKs or API examples before corresponding public Modelify interfaces exist.

## Four-week maintenance cycle (starting 2026-12-28)

Keep this project on a predictable weekly cadence. Each week should ship one focused improvement or resource, with tests and documentation updated in the same change.

| Week | Focus | Planned deliverable | Status |
| --- | --- | --- | --- |
| 1 | Garment QA batch workflow | Versioned JSON batch-report export, aggregate pass/fail/warning summary, CLI integration tests, and bilingual usage docs. | In progress on `feat/garment-check-json-report` |
| 2 | Fashion MCP workflow | Add a practical batch-QA workflow example and improve tool usage/error guidance without adding speculative vision capabilities. | Planned |
| 3 | Fashion Prompt Library | Publish 20 curated, clearly categorized prompt recipes with required inputs, intended use, and fidelity cautions. | Planned |
| 4 | Agent API ecosystem | Add a runnable TypeScript OAuth 2.1 PKCE + Agent API v1 example based only on the documented public endpoints. | Planned |

### Weekly acceptance criteria

- The change solves a documented user or developer workflow; avoid feature work that duplicates Modelify.fit.
- Code changes include focused automated tests and pass the repository CI workflow.
- User-facing behavior is documented in English and Simplified Chinese where appropriate.
- Release notes and version numbers are updated only when a tagged release is actually published.
- If no evidence supports a code change, ship a useful documentation/example improvement instead of adding speculative functionality.

## Current maintenance notes

**Repository health checked: 2026-12-28**

- The repository is public, uses `main` as its default branch, and remains licensed under Apache-2.0.
- The latest inspected `main` commit is `3589507` (2026-12-24); the newest commits are primarily dependency maintenance, following the December 17 Garment QA homepage update.
- No open standalone GitHub issues were returned by the current repository search.
- The Week 1 JSON batch-report enhancement is being developed on `feat/garment-check-json-report`; it must pass CI before being marked complete or merged.
- Keep the weekly maintenance cadence lightweight: inspect repository health, make one evidence-based improvement, run the relevant checks, and open a PR when a change is warranted.
- Canonical GitHub-to-Modelify referral URL conventions are documented in [`docs/GROWTH-STRATEGY.md`](GROWTH-STRATEGY.md); UTM tags alone do not verify analytics or conversion events.
- Do not add image-generation features or duplicate Modelify.fit product capabilities. Case studies must distinguish the two Modelify.fit showcases from the three synthetic teaching examples.
- End-to-end attribution and funnel analytics remain deferred from this maintenance cycle unless real conversion evidence makes them a priority.
- The mirror workflow skips Dependabot-triggered runs because repository secrets are not exposed to those workflows. Ordinary branch and main mirror runs should continue normally. Never print or commit token values.

## Release principle

Only mark a resource, case, or tool complete after its files, instructions, and verification are committed. Every example must accurately disclose its source tool, limitations, and observed failure modes.
