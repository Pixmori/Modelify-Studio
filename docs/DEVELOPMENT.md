# Development

## Project direction

Modelify Studio is an open-source resource and developer-content repository that helps attract relevant users to [Modelify](https://modelify.fit). It is not a standalone image-generation application.

## Working on this repository

Most contributions are content or small, independently useful tools:
- Improve guides, tutorials, and use-case documentation.
- Add prompts with clear examples and usage notes.
- Contribute properly licensed or owned reference assets.
- Build small image preparation or validation utilities.
- Add reproducible examples based on verified public Modelify interfaces.

## Development setup

The repository currently contains a Next.js web shell and a worker scaffold from an earlier product direction. They are not required to use the documentation and resource content. Do not assume the old web/worker scaffolds provide a functioning generation workflow.

For a tool under tools/, follow that tool's own README for prerequisites and commands. Every tool should include a focused test or validation procedure.

## Engineering expectations

- Keep contributions small and easy to review.
- Document inputs, outputs, prerequisites, and limitations.
- Avoid unnecessary infrastructure and dependencies.
- Never commit credentials, customer data, private images, or generated private assets.
- Do not add duplicate image-generation, provider, queue, or account infrastructure.
- Update documentation whenever a tool or example changes.
- Verify all commands and integration details before documenting them as working.

## Contribution priority

Prefer work that is useful on its own, relevant to fashion/e-commerce audiences, and naturally helps people discover Modelify. See [Growth Strategy](GROWTH-STRATEGY.md) and [Roadmap](ROADMAP.md).
