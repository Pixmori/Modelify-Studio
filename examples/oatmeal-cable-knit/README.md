# Case study: oatmeal cable-knit sweater

<sub>**Case type:** synthetic illustrative example · **Workflow:** synthetic flat-lay illustration → illustrative on-model catalog draft · **Category:** knitwear</sub>

This case uses original vector illustrations to demonstrate knitwear fidelity checks. It is not a real SKU, customer result, or Modelify.fit generation. The model image is a conceptual catalog mock-up, not a photograph.

## Before and after

| Synthetic garment reference | Illustrative on-model draft |
| :---: | :---: |
| <img src="garment-reference.svg" width="300" alt="Synthetic flat-lay illustration of an oatmeal cable-knit sweater with crew neck and ribbed edges" /> | <img src="on-model-draft.svg" width="300" alt="Stylized model illustration wearing an oatmeal cable-knit sweater" /> |
| [Open source SVG](garment-reference.svg) · 900 × 1100 | [Open draft SVG](on-model-draft.svg) · 900 × 1100 |

## Workflow and source notes

- **Input:** synthetic oatmeal crew-neck sweater with central cable-knit columns, dropped shoulders, ribbed collar, cuffs, and hem.
- **Tool / product:** hand-authored SVG illustration for this educational case; no image-generation engine was used.
- **Settings:** Not applicable.
- **Prompt status:** Not applicable; no generative prompt or model run exists.
- **Scope:** a visual QA teaching example only. It does not demonstrate Modelify.fit output quality or real fabric behavior.

## Fidelity review

| Attribute | Observed result | Review |
| --- | --- | --- |
| Cable-knit structure | The source has two prominent cable columns and a center rib; the draft reduces this to simplified, less-defined lines. | <sub>Partially retained</sub> |
| Stitch density | Individual stitches are not represented in either illustration at a measurable scale. | <sub>Not verifiable</sub> |
| Neckline | The crew neck remains recognizable, but the ribbed collar depth is simplified. | <sub>Partially retained</sub> |
| Cuffs and hem | Ribbed edges are visible in the source; the draft does not clearly retain their rib structure. | <sub>Needs review</sub> |
| Sleeve volume | The draft sleeves appear narrower than the source silhouette. | <sub>Needs review</sub> |
| Yarn texture | The flat vector artwork cannot represent fiber halo, pilling, or real yarn texture. | <sub>Not verifiable</sub> |

## Pre-publish checklist

- [ ] Compare cable count, direction, width, and symmetry.
- [ ] Verify crew-neck depth and ribbed collar width.
- [ ] Check sleeve volume, shoulder drop, cuff width, and body length.
- [ ] Inspect ribbing at cuffs and hem independently from the body knit pattern.
- [ ] Confirm yarn texture, fiber halo, and color under neutral light using real photographs.
- [ ] Do not infer yarn composition or hand-feel from a generated image.

## Inspect and continue

- [Open this case in Garment Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html?case=knitwear)
- [Shared garment QA checklist](../../docs/GARMENT_QA_CHECKLIST.md)
- [Case Study Review Method](../../docs/CASE_STUDY_METHOD.md)
- [Browse all cases](../README.md)
- [Try Modelify flat-lay-to-model workflow](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=oatmeal_knit_synthetic_case)

---

**Evidence note:** This is an original synthetic vector teaching illustration. It is not a Modelify.fit output or a real product photograph.
