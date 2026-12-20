import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const pilotRoot = path.resolve(import.meta.dirname, "..");
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "servicehub-pilot-"));

try {
  const tscCommand = process.platform === "win32" ? "npx.cmd" : "npx";
  const compileResult = spawnSync(
    tscCommand,
    [
      "--no-install",
      "tsc",
      "-p",
      path.join(pilotRoot, "tsconfig.json"),
      "--outDir",
      tempDir,
    ],
    {
      cwd: pilotRoot,
      stdio: "inherit",
      shell: process.platform === "win32",
    },
  );

  if (compileResult.status !== 0) {
    process.exit(compileResult.status ?? 1);
  }

  fs.cpSync(path.join(pilotRoot, "sql"), path.join(tempDir, "sql"), {
    recursive: true,
  });

  const testFiles = [
    path.join(tempDir, "tests", "unit", "domain-and-validation.test.js"),
    path.join(tempDir, "tests", "integration", "service-orders.test.js"),
  ];

  const testResult = spawnSync(process.execPath, ["--test", ...testFiles], {
    cwd: pilotRoot,
    stdio: "inherit",
  });

  process.exit(testResult.status ?? 1);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
