# Flat-lay to on-model: striped T-shirt catalog draft

One image-generation run with a synthetic T-shirt reference. The input is an illustration, not a real SKU. The result is AI-generated, not an actual fit or material reference.

| Synthetic reference | Generated draft |
| :---: | :---: |
| <img src="garment-reference.png" width="260" alt="Navy tee flat-lay illustration with three orange stripes and a cream M7 patch" /> | <img src="on-model-draft.jpg" width="260" alt="AI-generated adult model wearing the navy striped tee" /> |
| [Download input PNG](garment-reference.png) · 800 × 800 | [Download output JPEG](on-model-draft.jpg) · 928 × 1152 |

## Run settings

- Tool: Agensi web image generation, Nano Banana 2.
- Settings selected: one output, 1K, 4:5. The downloaded file measured 928 × 1152.
- This is one illustrative result, not a benchmark or a test of the Modelify.fit generation engine or the Agensi buyer-side skill.

## Copyable prompt

This reusable prompt is reconstructed for this example. It is not a verbatim log of the test, and it does not guarantee the same output.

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

## What held up and what drifted

| Check | What we saw |
| --- | --- |
| Body color and chest patch | The navy base and M7 patch were recognizable. No exact color match was measured. |
| Stripe count and placement | The output retained three front stripes. They looked wider and darker than in the reference. |
| Neckline and hem | Both remained visible. |
| Sleeves and fit | The sleeves looked more fitted on the generated model. The illustration is not enough to verify how a real shirt fits. |

## Before using a generated catalog photo

- [ ] Compare stripe count, width, spacing, and color with a real product photo.
- [ ] Confirm the chest patch's text, size, and placement.
- [ ] Check the neckline, sleeves, and hem for changes.
- [ ] Reject or revise the output if it misrepresents color, fit, material, or construction.

[Inspect side-by-side in browser](https://pixmori.github.io/Modelify-Studio/inspector.html?case=tee) · [Garment QA Checklist](../../docs/GARMENT_QA_CHECKLIST.md) · [More prompt recipes](../../prompts/README.md) · [Try Flat-Lay to Model on Modelify](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=striped_tee_case)
