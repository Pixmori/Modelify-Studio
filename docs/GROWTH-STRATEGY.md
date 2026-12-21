# Growth Strategy

## Purpose and project boundary

Modelify Studio is the Apache-2.0 open-source resource and discovery entry point for [Modelify.fit](https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=growth_strategy). It attracts relevant developers, designers, and e-commerce teams with practical guides, prompt libraries, examples, and lightweight utilities.

Modelify.fit remains the hosted commercial product. This strategy does not propose a separate Studio SaaS, self-hosted generation service, or provider orchestration product.

This document is the source of truth for referral URL conventions used by public links in this repository.

## Canonical referral URL

Use this parameter set for public calls to action that send visitors from Modelify Studio to Modelify.fit:

```text
https://modelify.fit/<relevant-destination>?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=<placement_slug>
```

Keep the first three values consistent:

| Parameter | Required value | Purpose |
| --- | --- | --- |
| `utm_source` | `github` | Identifies GitHub as the referring source. |
| `utm_medium` | `opensource` | Identifies the open-source distribution channel. |
| `utm_campaign` | `modelify_studio` | Groups referrals from this project. |
| `utm_content` | A stable, placement-specific slug | Distinguishes the exact link location or resource. |

Use lowercase `snake_case` for `utm_content`, for example `readme_en`, `readme_zh`, `readme_camel_coat`, `wiki_home`, `pages_home`, `qa_checklist`, `cli_garment_check`, `fashion_mcp`, or `growth_strategy`. Reuse a slug only when the placement is the same. Do not put personal data or user identifiers in any UTM value.

Prefer the most relevant Modelify destination rather than sending every link to the homepage. If a destination already has query parameters, append the UTM parameters with `&` instead of starting a second query string.

## Link maintenance

When adding or changing a public Modelify link:

1. Keep `utm_source`, `utm_medium`, and `utm_campaign` exactly as defined above.
2. Choose a stable `utm_content` value that identifies the README section, wiki page, example, tool, release, or site placement.
3. Link to the most relevant official Modelify destination for that context.
4. Check that the final URL contains one copy of each required parameter and that the destination path is intentional.
5. Do not describe a link as a measured conversion path merely because it contains UTM parameters.

## Measurement status and limits

UTM parameters label outbound URLs. They do not, by themselves, prove that visits, registrations, first generations, or paid conversions are being collected or attributed.

The current [roadmap](ROADMAP.md) defers end-to-end `utm_content` → signup → `first_generation_completed` validation and states that no PostHog validation is planned in this maintenance cycle. Accordingly:

- Do not claim analytics, event capture, or conversion attribution is working without checking the relevant Modelify analytics source.
- Do not report signup, first-generation, or revenue results from link tags alone.
- Keep funnel validation marked deferred until the event flow has been tested and the results are documented.

## Distribution priorities

Prioritize useful, independently valuable resources over promotional volume:

1. Publish accurate garment case studies with clear provenance and limitations.
2. Improve searchable prompt recipes and practical fashion/e-commerce guides.
3. Promote the browser Inspector, CLI, and local MCP toolkit where they solve a concrete workflow problem.
4. Use contextual Modelify links that match the resource being viewed.
5. Record referral and activation results only when the underlying analytics have been verified.

The success goal is qualified discovery and first-generation activation on Modelify.fit, not traffic or GitHub stars in isolation.
