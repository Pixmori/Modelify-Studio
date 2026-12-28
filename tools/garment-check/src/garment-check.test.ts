import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";
import { analyzeImageBuffer, createBatchReport } from "./index.js";
import { runCheckTool } from "./mcp.js";
import { generateFashionPrompt, getGarmentQaRules } from "./fashion-workflow.js";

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

test("batch report includes a stable schema, summary counts, and warning totals", () => {
  const warningImage = analyzeImageBuffer("warning.png", makeSolidPng(700, 700, [255, 255, 255], [20, 20, 20]), "ai-input");
  const failedImage = analyzeImageBuffer("failed.png", makeSolidPng(400, 400, [255, 255, 255], [20, 20, 20]), "ai-input");
  const report = createBatchReport(
    [warningImage, failedImage],
    "ai-input",
    new Date("2026-12-28T00:00:00.000Z")
  );

  assert.equal(report.schemaVersion, "1.0.0");
  assert.equal(report.generatedAt, "2026-12-28T00:00:00.000Z");
  assert.equal(report.preset, "ai-input");
  assert.deepEqual(report.summary, { total: 2, passed: 1, failed: 1, warnings: 1 });
  assert.equal(report.reports.length, 2);
});

test("CLI writes a structured batch report while keeping --json stdout backward compatible", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "garment-check-report-"));
  const reportPath = path.join(tempDir, "nested", "batch-report.json");
  const samplePath = path.resolve("../../examples/camel-wool-coat/garment-hanger.jpg");
  const cliPath = path.resolve("dist/cli.js");

  try {
    const result = spawnSync(
      process.execPath,
      [cliPath, "--preset", "ai-input", "--json", "--report", reportPath, samplePath],
      { encoding: "utf8" }
    );

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /JSON report written to/);
    assert.ok(fs.existsSync(reportPath));

    const savedReport = JSON.parse(fs.readFileSync(reportPath, "utf8"));
    assert.equal(savedReport.schemaVersion, "1.0.0");
    assert.equal(savedReport.preset, "ai-input");
    assert.equal(savedReport.summary.total, 1);
    assert.equal(savedReport.summary.passed, 1);
    assert.equal(savedReport.reports[0].file, samplePath);

    const stdoutReports = JSON.parse(result.stdout);
    assert.ok(Array.isArray(stdoutReports));
    assert.equal(stdoutReports.length, 1);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("MCP runCheckTool summarizes directory results", () => {
  const sampleDir = path.resolve("../../examples/camel-wool-coat");
  const summary = runCheckTool([sampleDir], "ai-input");
  assert.equal(summary.total, 2);
  assert.equal(summary.passedCount, 2);
  assert.equal(summary.failedCount, 0);
  assert.ok(summary.nextStep.includes("utm_content=mcp_garment_check"));
});


test("MCP QA rules expose preset thresholds and explain heuristic limitations", () => {
  const allRules = getGarmentQaRules();
  assert.equal(allRules.presets.length, 3);
  assert.equal(allRules.presets.find((preset) => preset.name === "amazon")?.minimumLongestEdgePx, 1000);
  assert.ok(allRules.measurementNotes.some((note) => note.includes("not official marketplace certification")));

  const shopifyRules = getGarmentQaRules("shopify");
  assert.equal(shopifyRules.presets.length, 1);
  assert.equal(shopifyRules.presets[0].requiresWhiteBackground, false);
});

test("fashion prompt uses supplied attributes without inventing missing garment facts", () => {
  const result = generateFashionPrompt({
    garmentType: "double-breasted wool coat",
    color: "camel",
    material: "brushed wool",
    details: ["six buttons in a 3x2 layout", "peak lapels", "two hip flap pockets"],
    scene: "studio-neutral",
    outputPurpose: "catalog",
  });

  assert.match(result.prompt, /double-breasted wool coat/);
  assert.match(result.prompt, /brushed wool/);
  assert.match(result.prompt, /six buttons in a 3x2 layout/);
  assert.match(result.prompt, /Do not add, remove, redesign, or simplify/);
  assert.equal(result.scene, "studio-neutral");
  assert.ok(result.negativePrompt.includes("invented garment details"));
  assert.ok(result.warnings.some((warning) => warning.includes("does not analyze an image")));
  assert.equal(result.suppliedAttributes.silhouette, null);
});

test("fashion prompt validates required and bounded input", () => {
  assert.throws(() => generateFashionPrompt({ garmentType: "" }), /garmentType/);
  assert.throws(
    () => generateFashionPrompt({ garmentType: "shirt", scene: "runway" as never }),
    /scene/
  );
  assert.throws(
    () => generateFashionPrompt({ garmentType: "shirt", details: Array.from({ length: 13 }, (_, i) => `detail ${i}`) }),
    /at most 12/
  );
});

test("MCP image checker enforces input path limit before filesystem access", () => {
  const paths = Array.from({ length: 21 }, (_, index) => `not-read-${index}.png`);
  assert.throws(() => runCheckTool(paths), /At most 20 input paths/);
});
