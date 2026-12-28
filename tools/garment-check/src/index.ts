import fs from "node:fs";
import path from "node:path";
import jpeg from "jpeg-js";
import { PNG } from "pngjs";

export type PresetName = "ai-input" | "amazon" | "shopify";

export interface PresetConfig {
  name: PresetName;
  minLongestEdge: number;
  recommendedLongestEdge: number;
  maxFileSizeBytes: number;
  minAspectRatio: number;
  maxAspectRatio: number;
  requireWhiteBg: boolean;
  minBorderWhiteRatio: number;
  minAxisFillRatio: number;
}

export const PRESETS: Record<PresetName, PresetConfig> = {
  "ai-input": {
    name: "ai-input",
    minLongestEdge: 512,
    recommendedLongestEdge: 1024,
    maxFileSizeBytes: 10 * 1024 * 1024,
    minAspectRatio: 0.45,
    maxAspectRatio: 2.2,
    requireWhiteBg: false,
    minBorderWhiteRatio: 0,
    minAxisFillRatio: 0.25,
  },
  amazon: {
    name: "amazon",
    minLongestEdge: 1000,
    recommendedLongestEdge: 1600,
    maxFileSizeBytes: 10 * 1024 * 1024,
    minAspectRatio: 0.5,
    maxAspectRatio: 2.0,
    requireWhiteBg: true,
    minBorderWhiteRatio: 0.85,
    minAxisFillRatio: 0.75,
  },
  shopify: {
    name: "shopify",
    minLongestEdge: 800,
    recommendedLongestEdge: 1500,
    maxFileSizeBytes: 20 * 1024 * 1024,
    minAspectRatio: 0.5,
    maxAspectRatio: 2.0,
    requireWhiteBg: false,
    minBorderWhiteRatio: 0,
    minAxisFillRatio: 0.3,
  },
};

export interface CheckFinding {
  rule: string;
  status: "pass" | "warn" | "fail";
  message: string;
}

export interface ImageReport {
  file: string;
  preset: PresetName;
  format: "png" | "jpeg";
  width: number;
  height: number;
  aspectRatio: number;
  fileSizeBytes: number;
  borderWhiteRatio: number;
  axisFillRatio: number;
  passed: boolean;
  findings: CheckFinding[];
}

export interface BatchReport {
  schemaVersion: "1.0.0";
  generatedAt: string;
  preset: PresetName;
  summary: {
    total: number;
    passed: number;
    failed: number;
    warnings: number;
  };
  reports: ImageReport[];
}

export function createBatchReport(
  reports: ImageReport[],
  preset: PresetName,
  generatedAt: Date = new Date()
): BatchReport {
  return {
    schemaVersion: "1.0.0",
    generatedAt: generatedAt.toISOString(),
    preset,
    summary: {
      total: reports.length,
      passed: reports.filter((report) => report.passed).length,
      failed: reports.filter((report) => !report.passed).length,
      warnings: reports.reduce(
        (count, report) => count + report.findings.filter((finding) => finding.status === "warn").length,
        0
      ),
    },
    reports,
  };
}

export interface DecodedImage {
  format: "png" | "jpeg";
  width: number;
  height: number;
  data: Uint8Array;
}

export function decodeImageBuffer(buffer: Uint8Array, extHint?: string): DecodedImage {
  const isPng =
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47;

  if (isPng || extHint === ".png") {
    const parsed = PNG.sync.read(Buffer.from(buffer));
    return {
      format: "png",
      width: parsed.width,
      height: parsed.height,
      data: parsed.data,
    };
  }

  const parsed = jpeg.decode(buffer, { useTArray: true, formatAsRGBA: true });
  return {
    format: "jpeg",
    width: parsed.width,
    height: parsed.height,
    data: parsed.data,
  };
}

function isNearWhiteOrTransparent(r: number, g: number, b: number, a: number): boolean {
  if (a < 200) return true;
  return r >= 245 && g >= 245 && b >= 245;
}

export function analyzeImageBuffer(
  file: string,
  buffer: Uint8Array,
  presetName: PresetName = "ai-input"
): ImageReport {
  const preset = PRESETS[presetName];
  const extHint = path.extname(file).toLowerCase();
  const decoded = decodeImageBuffer(buffer, extHint);
  const { width, height, data, format } = decoded;

  // Sample pixels cleanly (stride 1 for small images, up to ~4px stride for large ones)
  const stride = Math.max(1, Math.floor(Math.max(width, height) / 400));
  let borderTotal = 0;
  let borderWhite = 0;
  let minX = width;
  let maxX = -1;
  let minY = height;
  let maxY = -1;

  const borderBandX = Math.max(2, Math.floor(width * 0.03));
  const borderBandY = Math.max(2, Math.floor(height * 0.03));

  for (let y = 0; y < height; y += stride) {
    for (let x = 0; x < width; x += stride) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];
      const white = isNearWhiteOrTransparent(r, g, b, a);

      const onBorder =
        x < borderBandX ||
        x >= width - borderBandX ||
        y < borderBandY ||
        y >= height - borderBandY;

      if (onBorder) {
        borderTotal += 1;
        if (white) borderWhite += 1;
      }

      if (!white) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const borderWhiteRatio = borderTotal > 0 ? borderWhite / borderTotal : 0;
  const subjectW = maxX >= minX ? maxX - minX + 1 : 0;
  const subjectH = maxY >= minY ? maxY - minY + 1 : 0;
  const axisFillRatio = Math.max(subjectW / width, subjectH / height);
  const longestEdge = Math.max(width, height);
  const aspectRatio = Number((width / height).toFixed(2));
  const fileSizeBytes = buffer.byteLength;

  const findings: CheckFinding[] = [];

  if (longestEdge < preset.minLongestEdge) {
    findings.push({
      rule: "resolution",
      status: "fail",
      message: `Longest edge ${longestEdge}px is below ${presetName} minimum (${preset.minLongestEdge}px).`,
    });
  } else if (longestEdge < preset.recommendedLongestEdge) {
    findings.push({
      rule: "resolution",
      status: "warn",
      message: `${width}×${height}px meets minimum, but ${preset.recommendedLongestEdge}px+ is recommended.`,
    });
  } else {
    findings.push({
      rule: "resolution",
      status: "pass",
      message: `${width}×${height}px meets ${presetName} resolution target.`,
    });
  }

  if (fileSizeBytes > preset.maxFileSizeBytes) {
    findings.push({
      rule: "file-size",
      status: "fail",
      message: `File size ${(fileSizeBytes / (1024 * 1024)).toFixed(2)} MB exceeds ${(preset.maxFileSizeBytes / (1024 * 1024)).toFixed(0)} MB limit.`,
    });
  } else {
    findings.push({
      rule: "file-size",
      status: "pass",
      message: `File size ${(fileSizeBytes / 1024).toFixed(1)} KB is within limit.`,
    });
  }

  if (aspectRatio < preset.minAspectRatio || aspectRatio > preset.maxAspectRatio) {
    findings.push({
      rule: "aspect-ratio",
      status: "fail",
      message: `Aspect ratio ${aspectRatio} is outside ${preset.minAspectRatio}–${preset.maxAspectRatio}.`,
    });
  } else {
    findings.push({
      rule: "aspect-ratio",
      status: "pass",
      message: `Aspect ratio ${aspectRatio} (${width}:${height}) is within bounds.`,
    });
  }

  if (preset.requireWhiteBg) {
    const pct = Math.round(borderWhiteRatio * 100);
    if (borderWhiteRatio < preset.minBorderWhiteRatio) {
      findings.push({
        rule: "white-background",
        status: "fail",
        message: `Border pure-white ratio is ${pct}% (need >= ${Math.round(preset.minBorderWhiteRatio * 100)}% for ${presetName}).`,
      });
    } else {
      findings.push({
        rule: "white-background",
        status: "pass",
        message: `Border pure-white ratio is ${pct}%.`,
      });
    }
  }

  const fillPct = Math.round(axisFillRatio * 100);
  if (subjectW === 0 || axisFillRatio < preset.minAxisFillRatio) {
    findings.push({
      rule: "framing",
      status: preset.requireWhiteBg ? "fail" : "warn",
      message: `Garment spans ${fillPct}% of longest axis (target >= ${Math.round(preset.minAxisFillRatio * 100)}%).`,
    });
  } else {
    findings.push({
      rule: "framing",
      status: "pass",
      message: `Garment framing covers ${fillPct}% of canvas axis.`,
    });
  }

  return {
    file,
    preset: presetName,
    format,
    width,
    height,
    aspectRatio,
    fileSizeBytes,
    borderWhiteRatio: Number(borderWhiteRatio.toFixed(3)),
    axisFillRatio: Number(axisFillRatio.toFixed(3)),
    passed: findings.every((f) => f.status !== "fail"),
    findings,
  };
}

export function collectImageFiles(targets: string[]): string[] {
  const results: string[] = [];
  const exts = new Set([".png", ".jpg", ".jpeg"]);

  for (const target of targets) {
    if (!fs.existsSync(target)) {
      throw new Error(`Path not found: ${target}`);
    }
    const stat = fs.statSync(target);
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
        if (entry.isFile() && exts.has(path.extname(entry.name).toLowerCase())) {
          results.push(path.join(target, entry.name));
        }
      }
    } else if (exts.has(path.extname(target).toLowerCase())) {
      results.push(target);
    }
  }
  return results;
}
