#!/usr/bin/env node
import fs from "node:fs";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { analyzeImageBuffer, collectImageFiles, PRESETS, type PresetName } from "./index.js";

export function runCheckTool(paths: string[], preset: PresetName = "ai-input") {
  if (!Array.isArray(paths) || paths.length === 0) {
    throw new Error("At least one local image file or directory path is required.");
  }
  if (!(preset in PRESETS)) {
    throw new Error(`Invalid preset "${preset}". Expected one of: ${Object.keys(PRESETS).join(", ")}`);
  }

  const files = collectImageFiles(paths);
  if (files.length === 0) {
    throw new Error("No PNG or JPEG images found in the specified path(s).");
  }

  const reports = files.map((file) => analyzeImageBuffer(file, fs.readFileSync(file), preset));
  return {
    preset,
    total: reports.length,
    passedCount: reports.filter((r) => r.passed).length,
    failedCount: reports.filter((r) => !r.passed).length,
    reports,
    nextStep:
      "https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=mcp_garment_check",
  };
}

export function createGarmentCheckMcpServer() {
  const server = new Server(
    { name: "modelify-garment-check", version: "0.1.0" },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
      {
        name: "check_garment_images",
        description:
          "Validate local garment PNG/JPEG images for AI virtual try-on (ai-input), Shopify, or Amazon main-image compliance (resolution, file size, aspect ratio, pure-white background ratio, and subject framing).",
        inputSchema: {
          type: "object",
          properties: {
            paths: {
              type: "array",
              items: { type: "string" },
              description: "Local PNG/JPEG file paths or directories to inspect.",
            },
            preset: {
              type: "string",
              enum: ["ai-input", "amazon", "shopify"],
              default: "ai-input",
              description: "Validation ruleset preset.",
            },
          },
          required: ["paths"],
        },
      },
    ],
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name !== "check_garment_images") {
      throw new Error(`Unknown tool: ${request.params.name}`);
    }
    const args = (request.params.arguments ?? {}) as { paths?: string[]; preset?: PresetName };
    const result = runCheckTool(args.paths ?? [], args.preset ?? "ai-input");
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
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
