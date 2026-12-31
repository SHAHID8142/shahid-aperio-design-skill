#!/usr/bin/env node
/**
 * Deterministic routing, command, negative-trigger, and sads-gate phase-card invariant suite.
 * Zero external API calls, zero dependencies; temp repo cleaned in finally.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src", "skills");
const ROUTER_PATH = path.join(ROOT, "skills", "sads", "SKILL.md");
const ROUTING_PATH = path.join(ROOT, "skills", "sads", "references", "routing.md");
const CATALOG_PATH = path.join(ROOT, "skills", "sads", "references", "catalog.md");
const GATE = path.join(ROOT, "skills", "sads", "scripts", "sads-gate.mjs");

function main() {
  const router = fs.readFileSync(ROUTER_PATH, "utf8");
  const routing = fs.readFileSync(ROUTING_PATH, "utf8");
  const catalog = fs.readFileSync(CATALOG_PATH, "utf8");
  const subSkills = new Set(
    fs.readdirSync(SRC, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name),
  );

  // 1. All documented /SADS commands exist in SKILL.md and named starter slugs exist in src/skills/ + catalog/routing
  const expectedCommands = [
    "start", "workflow", "build", "fix", "polish", "audit", "check",
    "redesign", "unslop", "live", "challenge", "redteam", "autopsy", "explain",
  ];
  const cmdSection = router.split("## 4. Commands")[1]?.split("## 5.")[0] || "";
  assert.ok(cmdSection.length > 0, "missing Commands section in router");
  for (const cmd of expectedCommands) {
    assert.ok(cmdSection.includes(`\`${cmd}\``) || cmdSection.includes(`${cmd}`), `missing command ${cmd} in router`);
  }
  const cmdSlugs = [...cmdSection.matchAll(/`([a-z]+-[a-z-]+)`/g)].map((m) => m[1]);
  for (const slug of cmdSlugs) {
    assert.ok(subSkills.has(slug), `router command references missing sub-skill ${slug}`);
  }
  console.log("PASS: 1. All 14 documented /SADS commands present and starter slugs resolve");

  // 2. routing.md Step 0 pools, Always-Eligible/exempt lists, Task Bundles, and Tier Index slugs all resolve (0 dead slugs, <=8 per bundle)
  const poolMatches = [
    ...routing.matchAll(/^\| (?:Marketing Site|SaaS App|E-Commerce|Printable \/ Docs|Development \/ Backend & Process) \| (.*?) \| (.*?) \|$/gm),
  ];
  assert.equal(poolMatches.length, 5, "expected 5 Step 0 project-type pool rows");
  for (const m of poolMatches) {
    for (const col of [m[1], m[2]]) {
      for (const s of [...col.matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1])) {
        assert.ok(subSkills.has(s), `Step 0 pool/skip slug does not resolve: ${s}`);
      }
    }
  }
  const bundleSection = routing.split("## Quick-Route Task Bundles")[1]?.split("## Tier Index")[0] || "";
  const bundleRows = [...bundleSection.matchAll(/^\| \*\*(.+?)\*\* \| (.*) \|$/gm)];
  assert.ok(bundleRows.length >= 20, "expected >=20 Quick-Route Task Bundles");
  for (const row of bundleRows) {
    const slugs = [...row[2].matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]);
    assert.ok(slugs.length <= 8, `bundle '${row[1]}' exceeds max 8 budget (${slugs.length})`);
    for (const s of slugs) {
      assert.ok(subSkills.has(s), `bundle '${row[1]}' lists missing slug: ${s}`);
    }
  }
  const catalogTierSection = catalog.split("\n## 2.")[0];
  const catalogSlugs = new Set([...catalogTierSection.matchAll(/^\| `([a-z0-9-]+)` \|/gm)].map((m) => m[1]));
  assert.equal(catalogSlugs.size, subSkills.size, "catalog count mismatch against src/skills/");
  for (const s of subSkills) {
    assert.ok(catalogSlugs.has(s), `missing from catalog.md: ${s}`);
    assert.ok(routing.includes(`\`${s}\``), `missing from routing.md: ${s}`);
  }
  console.log("PASS: 2. Zero dead slugs and full catalog/routing parity across all 131 sub-skills");

  // 3. Explicit negative-trigger, Contract Lock archetype, and small-model invariants
  const unslop = fs.readFileSync(path.join(SRC, "unslop-audit", "SKILL.md"), "utf8");
  assert.ok(
    router.includes("routes to `fix`/`audit`, never `unslop`") &&
      unslop.includes("routes to\n`fix`/`audit`") &&
      unslop.includes("never an unslop audit"),
    "missing negative-trigger rule separating logic/perf bugfix from unslop-audit",
  );
  for (const reqArch of ["full-stack-app", "api-backend", "desktop-webview", "mobile-app", "desktop-native-plugin", "print-docs"]) {
    const line = router.split("\n").find((l) => l.includes(`\`${reqArch}\``));
    assert.ok(line && line.includes("**Yes**"), `Contract Lock must stay mandatory for ${reqArch}`);
  }
  assert.ok(router.includes("**Small-model mode**") && router.includes("2–4 refs\n  (max 5)"), "missing small-model mode budget");

  const bugBundle = bundleRows.find((r) => r[1] === "Bug Triage / Debugging");
  assert.ok(bugBundle, "missing Bug Triage / Debugging starter bundle in routing.md");
  const bugSlugs = [...bugBundle[2].matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]);
  assert.ok(bugSlugs.includes("autopsy") && bugSlugs.includes("testing-qa-automation") && bugSlugs.includes("verification-gates"));
  assert.ok(bugBundle[2].includes("MUST NOT trigger `unslop-audit`"));
  const debugCmdLine = cmdSection.split("\n").find((l) => l.includes("`debug`"));
  assert.ok(debugCmdLine && debugCmdLine.includes("`autopsy`") && debugCmdLine.includes("never `unslop-audit`"));

  const polishBundle = bundleRows.find((r) => r[1].startsWith("Component Polish"));
  assert.ok(polishBundle, "missing Component Polish bundle in routing.md");
  const polishSlugs = [...polishBundle[2].matchAll(/`([a-z0-9-]+)`/g)].map((x) => x[1]);
  assert.ok(polishSlugs.includes("verification-gates") && polishSlugs.includes("ux-laws") && polishSlugs.includes("motion-and-microinteractions") && polishSlugs.includes("keyboard-and-focus-system"));
  assert.ok(polishBundle[1].includes("6-Point") && polishBundle[2].includes("micro-tweak stays Fast"));
  const polishCmdLine = cmdSection.split("\n").find((l) => l.includes("`polish`"));
  assert.ok(polishCmdLine && polishCmdLine.includes("`verification-gates`") && polishCmdLine.includes("6-Point Component Polish Protocol") && polishCmdLine.includes("Micro-tweak"));

  console.log("PASS: 3. Negative-trigger boundaries, Bug Triage & 6-Point Polish routes, Contract Lock archetypes, and small-model cap verified");

  // 4. sads-gate.mjs next emits <= 20 lines across ALL phases
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sads-routing-test-"));
  try {
    execFileSync("git", ["init"], { cwd: tmp, stdio: "pipe" });
    execFileSync("git", ["config", "user.email", "test@local"], { cwd: tmp, stdio: "pipe" });
    execFileSync("git", ["config", "user.name", "SADS Test"], { cwd: tmp, stdio: "pipe" });
    fs.mkdirSync(path.join(tmp, "src"), { recursive: true });
    fs.writeFileSync(path.join(tmp, "src", "index.js"), "console.log(1);\n");
    execFileSync("git", ["add", "."], { cwd: tmp, stdio: "pipe" });
    execFileSync("git", ["commit", "-m", "init"], { cwd: tmp, stdio: "pipe" });
    execFileSync(process.execPath, [GATE, "init", "--project", tmp, "--archetype", "full-stack-app"], { cwd: tmp, stdio: "pipe" });

    const assertPhaseCard = (expectedPhase) => {
      const r = spawnSync(process.execPath, [GATE, "next", "--project", tmp], { cwd: tmp, encoding: "utf8" });
      assert.equal(r.status, 0, r.stderr);
      const lines = r.stdout.trim().split(/\r?\n/);
      assert.ok(lines.length <= 20, `${expectedPhase} next card exceeded 20 lines (${lines.length})`);
      assert.ok(r.stdout.includes(expectedPhase), `expected phase '${expectedPhase}' in next output`);
    };

    assertPhaseCard("Interview");
    fs.mkdirSync(path.join(tmp, "docs"), { recursive: true });
    fs.writeFileSync(path.join(tmp, "docs", "PROJECT.md"), "# Test\n");
    execFileSync(process.execPath, [GATE, "advance", "--project", tmp, "--to", "Roadmap"], { cwd: tmp, stdio: "pipe" });
    assertPhaseCard("Roadmap");

    execFileSync(process.execPath, [GATE, "advance", "--project", tmp, "--to", "ContractLock"], { cwd: tmp, stdio: "pipe" });
    assertPhaseCard("ContractLock");

    fs.writeFileSync(path.join(tmp, "docs", "CONTRACT.md"), "# Contract\n");
    execFileSync(process.execPath, [GATE, "lock-contract", "--project", tmp, "--file", "docs/CONTRACT.md"], { cwd: tmp, stdio: "pipe" });
    execFileSync(process.execPath, [GATE, "advance", "--project", tmp, "--to", "Preview"], { cwd: tmp, stdio: "pipe" });
    assertPhaseCard("Preview");

    execFileSync(process.execPath, [GATE, "approve", "--project", tmp, "--scope", "Preview", "--owner-quote", "ok"], { cwd: tmp, stdio: "pipe" });
    execFileSync("git", ["add", "docs/PROJECT.md", "docs/CONTRACT.md", ".gitignore"], { cwd: tmp, stdio: "pipe" });
    execFileSync("git", ["commit", "-m", "docs"], { cwd: tmp, stdio: "pipe" });
    execFileSync(process.execPath, [GATE, "advance", "--project", tmp, "--to", "Chunk"], { cwd: tmp, stdio: "pipe" });
    execFileSync(process.execPath, [GATE, "start-chunk", "--project", tmp, "--id", "c1", "--files", "src/index.js"], { cwd: tmp, stdio: "pipe" });
    assertPhaseCard("Chunk");

    execFileSync(process.execPath, [GATE, "verify-chunk", "--project", tmp, "--trust-project"], { cwd: tmp, stdio: "pipe" });
    assertPhaseCard("AwaitingApproval");

    console.log("PASS: 4. sads-gate.mjs next stays <=20 lines across Interview/Roadmap/ContractLock/Preview/Chunk/AwaitingApproval");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  console.log("\nALL 4/4 ROUTING & TRIGGER EVALS PASSED");
}

main();
