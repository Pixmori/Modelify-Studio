# Case Study Review Method

This guide defines how Modelify Studio documents AI fashion-photography examples. Its purpose is to make case studies useful, comparable, and honest about what the available images can and cannot prove.

## 1. Declare provenance first

Every case must use one of these labels:

| Label | Meaning | Allowed claims |
| --- | --- | --- |
| **Modelify.fit showcase** | The documented output was generated with Modelify.fit. | Describe the observed input/output and known workflow details. Do not invent settings that were not recorded. |
| **Third-party tool demo** | The output was generated with a named external tool. | Attribute the output to that tool; do not imply it demonstrates Modelify.fit. |
| **Synthetic illustrative example** | The source garment or scenario is synthetic or illustrative. | Explain the prompt and visible differences. Do not claim real-SKU fit, material accuracy, customer results, or Modelify engine performance. |

If provenance is uncertain, do not publish the case as a product showcase until it is verified.

## 2. Preserve the evidence trail

Record the following whenever available:

- Original garment reference and generated output.
- Tool or product used, including a link to the relevant official workflow.
- Run date and generation settings, if actually recorded.
- Prompt text and whether it is verbatim, reconstructed, or unavailable.
- Image dimensions and any resizing or compression applied to repository copies.
- Number of runs represented by the case.

Use **Not recorded** for missing information. Never infer a model, seed, setting, prompt, or customer context from the resulting image.

## 3. Review the garment in a fixed order

Inspect the output at full size, comparing the same visible area in the reference and result.

1. **Identity and design:** garment type, neckline, collar, sleeves, hem, silhouette, and distinctive design features.
2. **Construction and hardware:** button count and layout, zippers, straps, seams, pockets, stitching, closures, and trims.
3. **Prints and branding:** logo or patch text, orientation, count, spacing, scale, and placement.
4. **Color and material appearance:** color under neutral light, fabric texture, sheen, transparency, and surface pattern.
5. **Fit and drape:** shoulder, waist, hip, sleeve, and hem proportions; folds and movement; changes caused by pose.
6. **Occlusion and framing:** hair, hands, accessories, crop, visible product area, and image clarity.
7. **Destination suitability:** marketplace main-image rules versus editorial, PDP, lookbook, or social use.

Do not treat a detail hidden in either image as verified.

## 4. Use consistent review labels

Use one label per attribute. These are qualitative observations, not a numerical benchmark.

- **Looks consistent** — the visible detail appears consistent with the reference.
- **Partially retained** — the main feature remains, but a visible difference exists.
- **Needs review** — a potentially important difference or obstruction needs human verification.
- **Not verifiable** — the available images do not show enough evidence to judge.
- **Channel-dependent** — suitability depends on the publishing destination, such as a white-background marketplace image versus an editorial lookbook.

Avoid an overall percentage score unless a separate, documented measurement protocol is introduced and applied consistently across a sufficiently representative dataset.

## 5. Separate observation from interpretation

Prefer concrete descriptions:

- Good: "The output shows three stripes; the middle stripe appears wider than in the reference."
- Avoid: "The pattern is 95% accurate" unless measured by a disclosed method.
- Good: "Hair covers the left strap, so strap symmetry cannot be verified."
- Avoid: "Both straps are accurate" when one is hidden.

Do not infer exact color values, fabric composition, physical fit, or construction from a generated image alone.

## 6. Make the publishing decision explicit

A case should end with a practical checklist covering:

- Product identity and construction.
- Color, pattern, and material appearance.
- Fit, drape, and occlusion.
- Cropping, image quality, and destination-channel rules.
- Any unresolved differences that require a new generation or manual review.

A visually attractive image is not automatically an acceptable product image. If a difference could misrepresent the item being sold, flag it and recommend revision or rejection.

## 7. Required case page structure

Use [CASE_STUDY_TEMPLATE.md](../examples/CASE_STUDY_TEMPLATE.md) for each new case. The case index should state its provenance and link to the full review and Inspector view.

Before publishing, verify that:

- Image files and relative links exist.
- Alt text accurately describes each image.
- Modelify links point to a relevant, verified workflow and use a distinct `utm_content`.
- Synthetic and third-party examples are not presented as Modelify.fit results.
- All claims are supported by the source images or recorded run notes.

## Related resources

- [Published examples and case studies](../examples/README.md)
- [Reusable case-study template](../examples/CASE_STUDY_TEMPLATE.md)
- [E-commerce apparel AI image QA checklist](GARMENT_QA_CHECKLIST.md)
- [Garment Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html)
