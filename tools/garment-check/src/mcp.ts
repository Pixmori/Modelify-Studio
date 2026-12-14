#!/usr/bin/env node
import fs from "node:fs";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { generateFashionPrompt, getGarmentQaRules, type FashionPromptInput } from "./fashion-workflow.js";
import { analyzeImageBuffer, collectImageFiles, PRESETS, type PresetName } from "./index.js";

const MAX_INPUT_PATHS = 20;
const MAX_IMAGE_FILES = 100;
const MAX_MCP_IMAGE_BYTES = 50 * 1024 * 1024;

export function runCheckTool(paths: string[], preset: PresetName = "ai-input") {
  if (!Array.isArray(paths) || paths.length === 0) {
    throw new Error("At least one local image file or directory path is required.");
  }
  if (paths.length > MAX_INPUT_PATHS) {
    throw new Error(`At most ${MAX_INPUT_PATHS} input paths can be inspected per call.`);
  }
  if (!Object.hasOwn(PRESETS, preset)) {
    throw new Error(`Invalid preset "${preset}". Expected one of: ${Object.keys(PRESETS).join(", ")}`);
  }
  for (const target of paths) {
    if (typeof target !== "string" || !target.trim() || target.length > 4096) {
      throw new Error("Each path must be a non-empty string of at most 4096 characters.");
    }
    if (fs.lstatSync(target).isSymbolicLink()) {
      throw new Error("Symbolic-link paths are not accepted. Pass the real image or directory path instead.");
    }
  }

  const files = [...new Set(collectImageFiles(paths))];
  if (files.length === 0) {
    throw new Error("No PNG or JPEG images found in the specified path(s).");
  }
  if (files.length > MAX_IMAGE_FILES) {
    throw new Error(`At most ${MAX_IMAGE_FILES} images can be inspected per call; split the directory into smaller batches.`);
  }

  const reports = files.map((file) => {
    const stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink()) {
      throw new Error(`Only regular image files are accepted: ${file}`);
    }
    if (stat.size > MAX_MCP_IMAGE_BYTES) {
      throw new Error(`Image exceeds the ${MAX_MCP_IMAGE_BYTES / (1024 * 1024)} MB MCP safety limit: ${file}`);
    }
    return analyzeImageBuffer(file, fs.readFileSync(file), preset);
  });

  return {
    preset,
    total: reports.length,
    passedCount: reports.filter((r) => r.passed).length,
    failedCount: reports.filter((r) => !r.passed).length,
    reports,
    limits: {
      maxInputPaths: MAX_INPUT_PATHS,
      maxImagesPerCall: MAX_IMAGE_FILES,
      maxImageBytes: MAX_MCP_IMAGE_BYTES,
    },
    nextStep:
      "https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=mcp_garment_check",
  };
}

const TOOL_DEFINITIONS = [
  {
    name: "check_garment_images",
    description:
      "Inspect user-selected local PNG/JPEG garment images for resolution, file size, aspect ratio, border-white ratio, and estimated framing. Uses local heuristic presets; it is not semantic image understanding or official marketplace certification.",
    inputSchema: {
      type: "object",
      properties: {
        paths: {
          type: "array",
          minItems: 1,
          maxItems: MAX_INPUT_PATHS,
          items: { type: "string", minLength: 1, maxLength: 4096 },
          description: "Local PNG/JPEG file paths or directories explicitly selected by the user.",
        },
        preset: {
          type: "string",
          enum: ["ai-input", "amazon", "shopify"],
          default: "ai-input",
          description: "Project heuristic ruleset. These presets do not guarantee marketplace acceptance.",
        },
      },
      required: ["paths"],
      additionalProperties: false,
    },
  },
  {
    name: "get_garment_qa_rules",
    description:
      "Return the current Modelify Studio garment QA thresholds and measurement limitations for ai-input, amazon, and shopify. Omit preset to return all presets.",
    inputSchema: {
      type: "object",
      properties: {
        preset: {
          type: "string",
          enum: ["ai-input", "amazon", "shopify"],
          description: "Optional preset name; omit to return all available presets.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "generate_fashion_prompt",
    description:
      "Create a reusable fashion photography prompt from user-supplied garment attributes. Deterministic, local, and zero-key: it does not inspect images or call an image-generation model, and it does not invent missing product attributes.",
    inputSchema: {
      type: "object",
      properties: {
        garmentType: { type: "string", minLength: 1, maxLength: 80, description: "Required garment category, e.g. double-breasted wool coat." },
        color: { type: "string", maxLength: 80, description: "Known product color." },
        material: { type: "string", maxLength: 100, description: "Known fabric or surface appearance." },
        silhouette: { type: "string", maxLength: 100, description: "Known fit or silhouette." },
        details: {
          type: "array",
          maxItems: 12,
          items: { type: "string", minLength: 1, maxLength: 120 },
          description: "Known construction and fidelity details such as button layout, collar, seams, pockets, print placement, or trims.",
        },
        scene: {
          type: "string",
          enum: ["studio-white", "studio-neutral", "lifestyle", "ecommerce", "editorial"],
          default: "ecommerce",
        },
        modelDescription: { type: "string", maxLength: 160, description: "Optional model casting or presentation direction." },
        outputPurpose: {
          type: "string",
          enum: ["catalog", "ecommerce", "campaign", "social"],
          default: "ecommerce",
        },
        avoid: {
          type: "array",
          maxItems: 12,
          items: { type: "string", minLength: 1, maxLength: 120 },
          description: "Additional unwanted visual outcomes.",
        },
      },
      required: ["garmentType"],
      additionalProperties: false,
    },
  },
] as const;

export function createGarmentCheckMcpServer() {
  const server = new Server(
    { name: "modelify-fashion-toolkit", version: "0.2.0" },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [...TOOL_DEFINITIONS],
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const args = (request.params.arguments ?? {}) as Record<string, unknown>;
    try {
      let result: unknown;
      switch (request.params.name) {
        case "check_garment_images":
          result = runCheckTool(
            args.paths as string[],
            (args.preset as PresetName | undefined) ?? "ai-input"
          );
          break;
        case "get_garment_qa_rules":
          result = getGarmentQaRules(args.preset as PresetName | undefined);
          break;
        case "generate_fashion_prompt":
          result = generateFashionPrompt(args as unknown as FashionPromptInput);
          break;
        default:
          throw new Error(`Unknown tool: ${request.params.name}`);
      }
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    } catch (error) {
      return {
        isError: true,
        content: [{ type: "text", text: error instanceof Error ? error.message : "Unknown tool error." }],
      };
    }
  });

  return server;
}

const isEntrypoint =
  process.argv[1]?.endsWith("mcp.js") || process.argv[1]?.endsWith("garment-check-mcp");

if (isEntrypoint) {
  const server = createGarmentCheckMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
