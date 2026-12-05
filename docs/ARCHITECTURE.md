# Project Architecture

## Status

This document describes Modelify Studio as a lightweight open-source content and tooling project. It is not a design for a second AI image-generation SaaS.

## Guiding principle

Keep the repository simple. Store reusable public resources and small tools here. Modelify.fit remains responsible for hosted image generation, provider integrations, user accounts, job orchestration, storage, and commercial product workflows.

## Repository layers

| Layer | Responsibility | Preferred implementation |
| --- | --- | --- |
| Documentation | Guides, tutorials, use cases, project information | Markdown |
| Prompt resources | Reusable prompts with examples and usage notes | Markdown / text / JSON |
| Reference assets | Properly licensed or owned images and examples | Optimized image assets |
| Lightweight tools | Image preparation, metadata inspection, validation | Python or TypeScript, chosen per tool |
| Integration examples | Reproducible examples using documented Modelify interfaces | Small isolated examples |
| Showcase | Product screenshots, before/after examples, visual explainers | Static assets and Markdown |

## Optional showcase website

A website is optional, not a required product runtime. If the repository needs a richer gallery or documentation experience, prefer a static site or static export that can be deployed cheaply and maintained with minimal effort.

Do not introduce a database, authentication system, queue, background worker, or server-side generation backend solely for the Studio repository.

## Relationship to Modelify

- Modelify is the source of truth for product functionality and API availability.
- Studio may link to Modelify and demonstrate verified workflows.
- Studio examples must use only documented, publicly available integration points.
- Do not copy proprietary Modelify backend code or rebuild its commercial features here.
- Keep product-specific secrets, customer data, and private assets out of this repository.

## Tool quality requirements

Every tool should have a narrow purpose, clear inputs and outputs, installation instructions, examples, and tests appropriate to its scope. A tool should be added only when it offers standalone value and supports the project's audience or acquisition goals.

## Maintenance

Prefer static content and small dependency footprints. Avoid adding infrastructure that creates recurring operational work without a clear acquisition or community benefit.
