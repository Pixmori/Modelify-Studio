import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";
import { analyzeImageBuffer } from "./index.js";
import { runCheckTool } from "./mcp.js";

function makeSolidPng(width: number, height: number, bg: [number, number, number], box?: [number, number, number]): Buffer {
  const png = new PNG({ width, height });
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const idx = (y * width + x) * 4;
      const inBox =
        box &&
        x >= Math.floor(width * 0.1) &&
        x <= Math.floor(width * 0.9) &&
        y >= Math.floor(height * 0.08) &&
        y <= Math.floor(height * 0.92);
      const [r, g, b] = inBox ? box : bg;
      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

test("passes amazon preset for 1000x1200 garment on pure white background", () => {
  const buf = makeSolidPng(1000, 1200, [255, 255, 255], [30, 50, 90]);
  const report = analyzeImageBuffer("shirt.png", buf, "amazon");
  assert.equal(report.passed, true);
  assert.equal(report.borderWhiteRatio, 1);
  assert.ok(report.axisFillRatio >= 0.8);
});

test("fails amazon preset when background is dark gray", () => {
  const buf = makeSolidPng(1000, 1200, [140, 140, 140], [30, 50, 90]);
  const report = analyzeImageBuffer("dark-bg.png", buf, "amazon");
  assert.equal(report.passed, false);
  const bgFinding = report.findings.find((f) => f.rule === "white-background");
  assert.equal(bgFinding?.status, "fail");
});

test("fails ai-input preset when resolution is below 512px", () => {
  const buf = makeSolidPng(400, 400, [255, 255, 255], [20, 20, 20]);
  const report = analyzeImageBuffer("tiny.png", buf, "ai-input");
  assert.equal(report.passed, false);
  assert.equal(report.findings.find((f) => f.rule === "resolution")?.status, "fail");
});

test("analyzes real example JPEG in repository", () => {
  const samplePath = path.resolve("../../examples/camel-wool-coat/garment-hanger.jpg");
  const report = analyzeImageBuffer(samplePath, fs.readFileSync(samplePath), "ai-input");
  assert.equal(report.passed, true);
  assert.equal(report.format, "jpeg");
  assert.equal(report.width, 768);
  assert.equal(report.height, 1024);
});

test("MCP runCheckTool summarizes directory results", () => {
  const sampleDir = path.resolve("../../examples/camel-wool-coat");
  const summary = runCheckTool([sampleDir], "ai-input");
  assert.equal(summary.total, 2);
  assert.equal(summary.passedCount, 2);
  assert.equal(summary.failedCount, 0);
  assert.ok(summary.nextStep.includes("utm_content=mcp_garment_check"));
});
