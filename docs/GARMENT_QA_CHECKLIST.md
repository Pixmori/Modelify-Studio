# E-commerce Apparel AI Image QA Checklist

A practical pre-publish inspection checklist informed by the published case studies in `examples/`. The library includes two Modelify.fit showcases ([camel wool coat](../examples/camel-wool-coat/README.md) and [burgundy satin dress](../examples/burgundy-satin-dress/README.md)) plus synthetic teaching examples ([striped tee](../examples/striped-tee-catalog/README.md), [blue striped shirt](../examples/blue-striped-shirt/README.md), and [oatmeal cable-knit](../examples/oatmeal-cable-knit/README.md)). Synthetic examples illustrate review techniques; they are not real-SKU validation or Modelify.fit generation evidence.

Use this checklist before publishing AI-generated on-model photos to a Shopify PDP, Amazon listing, or brand lookbook. You can also run these checks side-by-side in the browser with the **[Fidelity Inspector](https://pixmori.github.io/Modelify-Studio/inspector.html)**.

---

## 1. Construction & Hardware Fidelity (High Return-Risk)

- [ ] **Collar / neckline:** Shape, depth, and width match the source garment (e.g., cowl drape vs. scoop neck, peak vs. notch lapel).
- [ ] **Closures & hardware:** Exact button count, row/column grid (e.g., 3×2 double-breasted), zipper direction, and fastener color match.
- [ ] **Pockets & seams:** Chest welt pockets, hip flap pockets, and visible topstitching appear in the right count and height.
- [ ] **No hallucinated occlusion:** Hair, hands, bags, or scarves do not hide critical details like spaghetti straps, logos, or collars.

## 2. Prints, Stripes & Logos

- [ ] **Count & spacing:** Stripe count, stripe width, and spacing match the flat-lay or hanger source (common AI drift: wider or darker stripes).
- [ ] **Logos & patches:** Chest badges, embroidery, and text remain legible, unmirrored, and accurately scaled.
- [ ] **Placement:** Graphic alignment sits at the true chest, hem, or sleeve position.

## 3. Fabric, Texture & Color Accuracy

- [ ] **Material texture:** Brushed wool, liquid satin sheen, knit rib, or cotton matte finish reads true to the real fabric.
- [ ] **Color under neutral light:** Warm editorial lighting or colored walls have not shifted navy, camel, or burgundy into a different SKU shade.

## 4. Silhouette, Fit & Styling

- [ ] **Sleeve & hem proportion:** Sleeves are not artificially tightened; hem length (cropped, hip, midi, knee) matches the physical cut.
- [ ] **Drape & body contour:** Walking or posed frames do not turn a relaxed-cut garment into a bodycon silhouette.
- [ ] **Added layers:** Undershirts, trousers, or shoes added by the model match your brand aesthetic and do not confuse what is being sold.

## 5. Channel & Marketplace Compliance

- [ ] **Marketplace main images (e.g., Amazon):** Pure white RGB(255, 255, 255) studio background, full garment visible, no props/racks.
- [ ] **PDP / Lookbook / Social:** Editorial or loft backgrounds fit brand tone without distracting artifacts or distorted floor reflections.

---

Need to re-run a garment with stricter framing or a plain studio background? Try **[Modelify.fit](https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=qa_checklist)**.
