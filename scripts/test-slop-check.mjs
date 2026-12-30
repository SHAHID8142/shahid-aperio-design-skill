#!/usr/bin/env node
/**
 * Deterministic tests for skills/sads/scripts/sads-slop-check.mjs.
 * Zero dependencies; isolated temp dir cleaned in finally.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SLOP_CHECK = path.join(ROOT, "skills", "sads", "scripts", "sads-slop-check.mjs");

function runSlop(args) {
  return spawnSync(process.execPath, [SLOP_CHECK, ...args], {
    cwd: ROOT,
    encoding: "utf8",
  });
}

function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sads-slop-test-"));
  try {
    const cleanDir = path.join(tmp, "clean");
    const sloppyDir = path.join(tmp, "sloppy");
    fs.mkdirSync(cleanDir, { recursive: true });
    fs.mkdirSync(sloppyDir, { recursive: true });

    // Clean editorial HTML/CSS sample (non-root container overflow-x: auto must pass cleanly)
    fs.writeFileSync(
      path.join(cleanDir, "index.html"),
      `<!doctype html>
<html lang="en">
<body>
  <main class="editorial-shell">
    <h1>Field Notes on Typography</h1>
    <p>[DEMO] Independent studio archive from Dhaka.</p>
    <div class="table-scroll"><table><tr><td>2026</td></tr></table></div>
  </main>
</body>
</html>
`,
      "utf8",
    );
    fs.writeFileSync(
      path.join(cleanDir, "styles.css"),
      `:root {
  --ink: #161614;
  --paper: #f7f5f0;
}
body {
  background: var(--paper);
  color: var(--ink);
}
.table-scroll {
  overflow-x: auto;
}
.card-clip {
  overflow-x: hidden;
}
`,
      "utf8",
    );

    // Deliberately sloppy HTML/CSS sample
    fs.writeFileSync(
      path.join(sloppyDir, "bad.html"),
      `<!doctype html>
<html lang="en">
<body class="overflow-x-hidden">
  <h1 class="bg-clip-text">Monograph System — quiet precision</h1>
  <p>Lorem ipsum dolor sit amet, trusted by 10k+ teams.</p>
  <button>🚀 Launch</button>
</body>
</html>
`,
      "utf8",
    );
    fs.writeFileSync(
      path.join(sloppyDir, "bad.css"),
      `html, body {
  overflow-x: hidden;
  transition: all 0.3s ease;
}
body {
  color: #000000;
}
`,
      "utf8",
    );

    const passed = [];
    // 1. Clean sample produces 0 findings & exits 0
    const cleanJson = runSlop([cleanDir, "--json"]);
    assert.equal(cleanJson.status, 0, cleanJson.stderr);
    const parsedClean = JSON.parse(cleanJson.stdout);
    assert.equal(parsedClean.files, 2);
    assert.equal(parsedClean.findings.length, 0, `expected 0 findings, got ${JSON.stringify(parsedClean.findings)}`);
    passed.push("PASS: 1. Clean editorial HTML/CSS sample passes with 0 false positives");

    // 2. Clean text output format
    const cleanText = runSlop([cleanDir]);
    assert.equal(cleanText.status, 0);
    assert.ok(cleanText.stdout.includes("slop-check: 2 files, 0 findings"), cleanText.stdout);
    passed.push("PASS: 2. Clean text output matches expected format");

    // 3. Deliberately sloppy sample triggers FAIL exit 1 + JSON findings for stacked tells, root overflow mask, and cliche demo copy
    const badJson = runSlop([sloppyDir, "--json"]);
    assert.equal(badJson.status, 1, "expected exit 1 on FAIL findings");
    const parsedBad = JSON.parse(badJson.stdout);
    const rulesHit = new Set(parsedBad.findings.map((f) => f.rule));
    for (const expected of ["gradient-text", "lorem", "cliche-demo-copy", "fake-stat", "emoji-icon", "root-overflow-mask", "transition-all", "pure-black-white"]) {
      assert.ok(rulesHit.has(expected), `missing expected rule ${expected}; got ${[...rulesHit]}`);
    }
    const rootMaskCount = parsedBad.findings.filter((f) => f.rule === "root-overflow-mask").length;
    assert.ok(rootMaskCount >= 2, `expected html+body CSS block and <body class="overflow-x-hidden"> both caught, got ${rootMaskCount}`);
    passed.push("PASS: 3. Deliberately sloppy sample catches stacked tells, root overflow-x mask, and AI-cliché demo titles");

    // 4. Text output for sloppy sample lists grades cleanly
    const badText = runSlop([sloppyDir]);
    assert.equal(badText.status, 1);
    assert.ok(badText.stdout.includes("FAIL") && badText.stdout.includes("WARN"), badText.stdout);
    passed.push("PASS: 4. Text output reports FAIL/WARN grades consistently");

    for (const line of passed) console.log(line);
    console.log(`\nALL ${passed.length}/${passed.length} SLOP-CHECK TESTS PASSED`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main();
