#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { analyzeImageBuffer, collectImageFiles, createBatchReport, PRESETS, type ImageReport, type PresetName } from "./index.js";

function printHelp() {
  console.log(`garment-check — Validate garment images for AI try-on & e-commerce

Usage:
  garment-check [--preset ai-input|amazon|shopify] [--json] [--report <file>] <file-or-dir...>

Options:
  --preset <name>   Validation ruleset (default: ai-input)
  --json            Output the per-image results as a JSON array on stdout
  --report <file>   Write a versioned JSON batch report with summary and findings
  -h, --help        Show this help message

Next step after passing input checks:
  Turn validated flat-lay/hanger photos into on-model catalog shots at:
  https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=cli_garment_check
`);
}

function main() {
  const args = process.argv.slice(2);
  let preset: PresetName = "ai-input";
  let jsonOutput = false;
  let reportPath: string | undefined;
  const targets: string[] = [];

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "-h" || arg === "--help") {
      printHelp();
      process.exit(0);
    } else if (arg === "--json") {
      jsonOutput = true;
    } else if (arg === "--report") {
      const value = args[i + 1];
      if (!value || value.startsWith("--")) {
        console.error("--report requires a file path.");
        process.exit(2);
      }
      reportPath = value;
      i += 1;
    } else if (arg === "--preset") {
      const value = args[i + 1] as PresetName | undefined;
      if (!value || !(value in PRESETS)) {
        console.error(`Invalid preset "${value ?? ""}". Expected one of: ${Object.keys(PRESETS).join(", ")}`);
        process.exit(2);
      }
      preset = value;
      i += 1;
    } else {
      targets.push(arg);
    }
  }

  if (targets.length === 0) {
    printHelp();
    process.exit(2);
  }

  let files: string[];
  try {
    files = collectImageFiles(targets);
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Unable to read input paths.");
    process.exit(2);
  }

  if (files.length === 0) {
    console.error("No PNG or JPEG images found in the specified path(s).");
    process.exit(2);
  }

  let reports: ImageReport[];
  try {
    reports = files.map((file) => analyzeImageBuffer(file, fs.readFileSync(file), preset));
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Unable to analyze one or more images.");
    process.exit(2);
  }

  if (reportPath) {
    const resolvedReportPath = path.resolve(reportPath);
    if (files.some((file) => path.resolve(file) === resolvedReportPath)) {
      console.error("Report path must not overwrite one of the input images.");
      process.exit(2);
    }
    const batchReport = createBatchReport(reports, preset);
    try {
      fs.mkdirSync(path.dirname(resolvedReportPath), { recursive: true });
      fs.writeFileSync(resolvedReportPath, `${JSON.stringify(batchReport, null, 2)}\n`, "utf8");
    } catch (error) {
      console.error(error instanceof Error ? `Unable to write report: ${error.message}` : "Unable to write report.");
      process.exit(2);
    }
    if (jsonOutput) {
      console.error(`JSON report written to ${resolvedReportPath}`);
    } else {
      console.log(`\nJSON report written to ${resolvedReportPath}`);
    }
  }

  if (jsonOutput) {
    console.log(JSON.stringify(reports, null, 2));
  } else {
    for (const report of reports) {
      const badge = report.passed ? "PASS" : "FAIL";
      console.log(`\n[${badge}] ${report.file} (${report.format.toUpperCase()} ${report.width}x${report.height}, preset=${report.preset})`);
      for (const f of report.findings) {
        const mark = f.status === "pass" ? "✓" : f.status === "warn" ? "!" : "✗";
        console.log(`  ${mark} [${f.rule}] ${f.message}`);
      }
    }
    console.log(
      `\nChecked ${reports.length} image(s). Ready to generate on-model shots? https://modelify.fit/flat-lay-to-model?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=cli_garment_check`
    );
  }

  process.exit(reports.every((r) => r.passed) ? 0 : 1);
}

main();
