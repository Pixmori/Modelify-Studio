import { PRESETS, type PresetName } from "./index.js";

export type FashionScene = "studio-white" | "studio-neutral" | "lifestyle" | "ecommerce" | "editorial";
export type FashionOutputPurpose = "catalog" | "ecommerce" | "campaign" | "social";

export interface FashionPromptInput {
  garmentType: string;
  color?: string;
  material?: string;
  silhouette?: string;
  details?: string[];
  scene?: FashionScene;
  modelDescription?: string;
  outputPurpose?: FashionOutputPurpose;
  avoid?: string[];
}

const SCENE_GUIDANCE: Record<FashionScene, string> = {
  "studio-white": "Use a clean, evenly lit white studio background with soft, controlled shadows.",
  "studio-neutral": "Use a restrained neutral studio background and soft commercial lighting.",
  lifestyle: "Use a believable lifestyle setting; keep the garment clearly visible and the environment secondary.",
  ecommerce: "Use clean commercial catalog framing, show the garment clearly, and avoid distracting props.",
  editorial: "Use a polished fashion-editorial composition while keeping the garment design faithful to the supplied description.",
};

const PURPOSE_GUIDANCE: Record<FashionOutputPurpose, string> = {
  catalog: "Create a consistent on-model catalog photograph suitable for a product listing.",
  ecommerce: "Create a clear e-commerce product photograph that prioritizes garment visibility and accurate product representation.",
  campaign: "Create a refined fashion campaign photograph without changing the garment design.",
  social: "Create an engaging social-commerce fashion photograph while keeping the garment easy to inspect.",
};

function cleanText(value: unknown, field: string, maxLength: number, required = false): string | undefined {
  if (value === undefined || value === null || value === "") {
    if (required) throw new Error(`"${field}" is required.`);
    return undefined;
  }
  if (typeof value !== "string") throw new Error(`"${field}" must be a string.`);
  const cleaned = value.replace(/[\\u0000-\\u001f\\u007f]/g, " ").replace(/\\s+/g, " ").trim();
  if (!cleaned && required) throw new Error(`"${field}" cannot be empty.`);
  if (cleaned.length > maxLength) throw new Error(`"${field}" must be ${maxLength} characters or fewer.`);
  return cleaned || undefined;
}

function cleanList(value: unknown, field: string, maxItems: number, maxLength: number): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw new Error(`"${field}" must be an array of strings.`);
  if (value.length > maxItems) throw new Error(`"${field}" can contain at most ${maxItems} items.`);
  return value.map((item, index) => {
    const cleaned = cleanText(item, `${field}[${index}]`, maxLength, true);
    return cleaned as string;
  });
}

function enumValue<T extends string>(value: unknown, field: string, allowed: readonly T[], fallback: T): T {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string" || !allowed.includes(value as T)) {
    throw new Error(`"${field}" must be one of: ${allowed.join(", ")}.`);
  }
  return value as T;
}

export function getGarmentQaRules(preset?: PresetName) {
  if (preset !== undefined && !Object.hasOwn(PRESETS, preset)) {
    throw new Error(`Invalid preset "${preset}". Expected one of: ${Object.keys(PRESETS).join(", ")}.`);
  }

  const names = preset ? [preset] : (Object.keys(PRESETS) as PresetName[]);
  return {
    source: "Modelify Studio garment-check heuristic presets",
    presets: names.map((name) => {
      const config = PRESETS[name];
      return {
        name,
        minimumLongestEdgePx: config.minLongestEdge,
        recommendedLongestEdgePx: config.recommendedLongestEdge,
        maximumFileSizeBytes: config.maxFileSizeBytes,
        minimumAspectRatio: config.minAspectRatio,
        maximumAspectRatio: config.maxAspectRatio,
        requiresWhiteBackground: config.requireWhiteBg,
        minimumBorderWhiteRatio: config.minBorderWhiteRatio,
        minimumGarmentAxisFillRatio: config.minAxisFillRatio,
      };
    }),
    measurementNotes: [
      "Resolution uses the image's longest edge.",
      "Aspect ratio is width divided by height.",
      "White-background ratio samples pixels in a narrow border band; it is not a full-image background segmentation.",
      "Garment framing is estimated from the bounding box of non-white/non-transparent pixels; it is a heuristic, not garment segmentation.",
      "The ai-input, amazon, and shopify presets are project defaults, not official marketplace certification or a guarantee of acceptance. Verify current requirements with the relevant platform.",
    ],
  };
}

export function generateFashionPrompt(input: FashionPromptInput) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("A prompt input object is required.");
  }

  const garmentType = cleanText(input.garmentType, "garmentType", 80, true) as string;
  const color = cleanText(input.color, "color", 80);
  const material = cleanText(input.material, "material", 100);
  const silhouette = cleanText(input.silhouette, "silhouette", 100);
  const details = cleanList(input.details, "details", 12, 120);
  const modelDescription = cleanText(input.modelDescription, "modelDescription", 160);
  const avoid = cleanList(input.avoid, "avoid", 12, 120);
  const scene = enumValue(input.scene, "scene", ["studio-white", "studio-neutral", "lifestyle", "ecommerce", "editorial"] as const, "ecommerce");
  const outputPurpose = enumValue(input.outputPurpose, "outputPurpose", ["catalog", "ecommerce", "campaign", "social"] as const, "ecommerce");

  const attributes = [
    `Garment: ${garmentType}`,
    color ? `Color: ${color}` : undefined,
    material ? `Material / surface: ${material}` : undefined,
    silhouette ? `Silhouette: ${silhouette}` : undefined,
    details.length ? `Construction and distinguishing details: ${details.join("; ")}` : undefined,
  ].filter(Boolean);

  const prompt = [
    PURPOSE_GUIDANCE[outputPurpose],
    "",
    "GARMENT REFERENCE — treat only the following supplied attributes as product facts:",
    ...attributes,
    "",
    "FIDELITY REQUIREMENTS:",
    "Preserve the supplied garment color, pattern, material appearance, silhouette, construction, seams, closures, pockets, trims, and proportions. Do not add, remove, redesign, or simplify product details. Do not invent logos, labels, text, prints, or accessories. If an attribute is not specified, do not invent a distinctive product feature.",
    SCENE_GUIDANCE[scene],
    modelDescription ? `Model direction: ${modelDescription}` : undefined,
    "Keep the garment unobstructed and sufficiently visible for product-detail review. Use realistic fabric behavior, natural anatomy, and clean photographic lighting.",
  ].filter((line): line is string => Boolean(line)).join("\\n");

  const negativePrompt = [
    "garment redesign",
    "invented garment details",
    "missing or extra construction details",
    "altered pattern placement",
    "incorrect garment color",
    "unrequested logos or text",
    "obstructed garment",
    ...avoid,
  ];

  return {
    prompt,
    negativePrompt: [...new Set(negativePrompt)],
    scene,
    outputPurpose,
    suppliedAttributes: {
      garmentType,
      color: color ?? null,
      material: material ?? null,
      silhouette: silhouette ?? null,
      details,
      modelDescription: modelDescription ?? null,
    },
    warnings: [
      "This tool assembles a prompt from user-supplied text; it does not analyze an image or call an image-generation model.",
      "For reliable product fidelity, provide a clear garment reference image to the generation service and review the generated result before publishing.",
      ...(!material || !silhouette || details.length === 0
        ? ["Some garment attributes were not supplied. Add material, silhouette, and distinguishing details when known; unspecified features are intentionally not invented."]
        : []),
    ],
    suggestedNextStep: "Generate with your chosen image tool, then inspect the output against the original garment reference using Modelify Studio's Garment Fidelity Inspector.",
    inspectorUrl: "https://pixmori.github.io/Modelify-Studio/inspector.html",
  };
}
