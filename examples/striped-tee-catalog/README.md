# Case study: striped T-shirt catalog draft

<sub>**Case type:** synthetic illustration teaching example · **Workflow:** illustrated flat-lay reference → AI-generated on-model draft · **Category:** tops</sub>

This example uses an illustrated synthetic T-shirt reference, not a real product SKU. The generated image is an illustrative draft, not evidence of actual garment fit, material behavior, or Modelify.fit generation quality.

## Before and after

| Synthetic garment reference | Generated illustrative draft |
| :---: | :---: |
| <img src="garment-reference.png" width="300" alt="Navy tee flat-lay illustration with three orange stripes and a cream M7 patch" /> | <img src="on-model-draft.jpg" width="300" alt="AI-generated adult model wearing the navy striped tee" /> |
| [Download input PNG](garment-reference.png) · 800 × 800 | [Download output JPEG](on-model-draft.jpg) · 928 × 1152 |

## Workflow and source notes

- **Input:** synthetic flat-lay illustration of a deep-navy short-sleeve crew-neck T-shirt with three rust-orange horizontal stripes and a cream M7 chest patch.
- **Tool used:** Agensi web image generation, Nano Banana 2.
- **Selected settings:** one output, 1K, 4:5; downloaded file measured 928 × 1152.
- **Prompt status:** the reusable prompt below was reconstructed for this example; it is not a verbatim generation log and does not guarantee the same output.
- **Scope:** one illustrative run, not a benchmark and not a test of the Modelify.fit generation engine or the Agensi buyer-side skill.

## Copyable prompt

```text
Use the attached garment image as the reference. Create one front-facing
e-commerce catalog photo of an adult model wearing the T-shirt. Use soft,
even studio lighting and a plain light gray background. Frame the model so
the entire shirt, sleeve edges, neckline, and hem are visible.

Match the reference: deep navy body, short sleeves, round neck, exactly
three rust-orange horizontal stripes, and a small cream M7 patch on the
wearer's left chest. Keep the stripe width, spacing, color, and placement
as close to the reference as possible. Keep the patch size and text.
Do not add graphics, logos, accessories, or design details not visible
in the reference. Do not change the fit to make the sleeves look tighter.
```

Upload the source image to a tool that accepts image references, paste the prompt, and compare the result against the source at full size. Exact reproduction is not expected.

## Fidelity review

| Attribute | Observed result | Review |
| --- | --- | --- |
| Body color and chest patch | Navy base and M7 patch were recognizable; no exact color match was measured. | <sub>Partially retained</sub> |
| Stripe count and placement | Three front stripes remained, but looked wider and darker than the reference. | <sub>Needs revision</sub> |
| Neckline and hem | Both remained visible. | <sub>Visible; inspect at full size</sub> |
| Sleeves and fit | Sleeves looked more fitted on the generated model. The illustration cannot establish real-world fit. | <sub>Not verifiable against a real SKU</sub> |

## Pre-publish checklist

- [ ] Compare stripe count, width, spacing, and color against a real product photograph.
- [ ] Confirm the chest patch text, size, and placement.
- [ ] Check neckline, sleeve openings, and hem for changes.
- [ ] Do not use this synthetic example to make claims about real fabric, fit, or SKU accuracy.
- [ ] Reject or revise any output that misrepresents product color, fit, material, or construction.

## Inspect and continue

- [Open this case in Garment Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html?case=tee)
- [Shared garment QA checklist](../../docs/GARMENT_QA_CHECKLIST.md)
- [Browse prompt recipes](../../prompts/README.md)
- [Try Modelify flat-lay-to-model workflow](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=striped_tee_case)
