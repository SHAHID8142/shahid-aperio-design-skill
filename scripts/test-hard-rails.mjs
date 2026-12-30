#!/usr/bin/env node
/**
 * End-to-end test suite for SADS hard rails:
 * - skills/sads/scripts/sads-gate.mjs (subcommands + legacy backward compatibility)
 * - skills/sads/scripts/sads-hook.mjs (fail-closed PreToolUse enforcement)
 *
 * Runs inside an isolated temp git repo under os.tmpdir(), cleaned up in finally.
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GATE = path.join(ROOT, "skills", "sads", "scripts", "sads-gate.mjs");
const HOOK = path.join(ROOT, "skills", "sads", "scripts", "sads-hook.mjs");

function runNode(script, args, opts = {}) {
  return spawnSync(process.execPath, [script, ...args], {
    encoding: "utf8",
    ...opts,
  });
}

function runGate(args, cwd) {
  return runNode(GATE, args, { cwd });
}

function runHook(payload, cwd) {
  const res = spawnSync(process.execPath, [HOOK], {
    cwd,
    input: typeof payload === "string" ? payload : JSON.stringify(payload),
    encoding: "utf8",
  });
  assert.equal(
    res.status,
    0,
    `hook must exit 0 (got ${res.status}): stderr=${res.stderr}`,
  );
  const parsed = JSON.parse(res.stdout.trim());
  assert.ok(
    parsed.decision === "allow" || parsed.decision === "deny",
    `invalid hook decision: ${res.stdout}`,
  );
  return parsed;
}

function writePayload(cwd, toolName, filePath) {
  const args =
    toolName === "Write" || toolName === "Edit"
      ? { file_path: filePath }
      : { Path: filePath };
  return {
    hookEventName: "PreToolUse",
    cwd,
    workspacePaths: [cwd],
    toolCall: { id: "t1", name: toolName, args },
  };
}

function shellPayload(cwd, toolName, commandLine) {
  const args =
    toolName === "Bash" ? { command: commandLine } : { CommandLine: commandLine };
  return {
    hookEventName: "PreToolUse",
    cwd,
    workspacePaths: [cwd],
    toolCall: { id: "t2", name: toolName, args },
  };
}

function git(cwd, args) {
  const res = spawnSync("git", args, { cwd, encoding: "utf8" });
  assert.equal(res.status, 0, `git ${args.join(" ")} failed: ${res.stderr}`);
  return res.stdout.trim();
}

function main() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sads-hard-rails-"));
  const results = [];
  const record = (name, fn) => {
    fn();
    results.push(name);
    console.log(`PASS: ${name}`);
  };

  try {
    // Initialize git repo in tmp
    git(tmp, ["init"]);
    git(tmp, ["config", "user.email", "test@example.com"]);
    git(tmp, ["config", "user.name", "SADS Test"]);
    fs.writeFileSync(path.join(tmp, "README.md"), "# Test Repo\n", "utf8");
    git(tmp, ["add", "README.md"]);
    git(tmp, ["commit", "-m", "chore: initial commit"]);

    // 1. init --install-hooks
    record("1. init --install-hooks creates state, .gitignore, and valid .agents/hooks.json", () => {
      const r = runGate(
        ["init", "--project", tmp, "--archetype", "full-stack-app", "--install-hooks"],
        tmp,
      );
      assert.equal(r.status, 0, r.stderr);

      const statePath = path.join(tmp, ".sads", "state.json");
      assert.ok(fs.existsSync(statePath), "missing .sads/state.json");
      const state = JSON.parse(fs.readFileSync(statePath, "utf8"));
      assert.equal(state.schemaVersion, 2);
      assert.equal(state.phase, "Interview");
      assert.equal(state.archetype, "full-stack-app");
      assert.equal(state.contractRequired, true);

      const gi = fs.readFileSync(path.join(tmp, ".gitignore"), "utf8");
      assert.ok(gi.split(/\r?\n/).some((l) => l.trim() === ".sads/"), ".sads/ missing from .gitignore");

      const hooksPath = path.join(tmp, ".agents", "hooks.json");
      assert.ok(fs.existsSync(hooksPath), "missing .agents/hooks.json");
      const hooks = JSON.parse(fs.readFileSync(hooksPath, "utf8"));
      const entries = hooks["sads-hard-rails"]?.PreToolUse;
      assert.ok(Array.isArray(entries) && entries.length === 1, "invalid hooks.json PreToolUse array");
      assert.equal(entries[0].hooks[0].type, "command");
      assert.ok(entries[0].hooks[0].command.includes("sads-hook.mjs"));
    });

    // 2. next prints compact phase card <= 20 lines
    record("2. next emits compact <=20 line phase card", () => {
      const r = runGate(["next", "--project", tmp], tmp);
      assert.equal(r.status, 0, r.stderr);
      const lines = r.stdout.trim().split(/\r?\n/);
      assert.ok(lines.length >= 5 && lines.length <= 20, `expected <=20 lines, got ${lines.length}`);
      assert.ok(r.stdout.includes("Interview"), "missing Interview phase");
    });

    // 3. Hook denies src/app.js and allows docs/ during Interview / Roadmap / ContractLock
    record("3. Hook denies src/app.js and allows docs/ in Interview, Roadmap, ContractLock", () => {
      assert.equal(runHook(writePayload(tmp, "write_file", "src/app.js"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "Write", "src/app.js"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", "docs/PROJECT.md"), tmp).decision, "allow");

      fs.mkdirSync(path.join(tmp, "docs"), { recursive: true });
      fs.writeFileSync(path.join(tmp, "docs", "PROJECT.md"), "# Project\nCRM app\n", "utf8");
      assert.equal(runGate(["advance", "--project", tmp, "--to", "Roadmap"], tmp).status, 0);
      assert.equal(runHook(writePayload(tmp, "edit_file", "src/app.js"), tmp).decision, "deny");

      assert.equal(runGate(["advance", "--project", tmp, "--to", "ContractLock"], tmp).status, 0);
      assert.equal(runHook(writePayload(tmp, "edit_file", "src/app.js"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", "docs/CONTRACT.md"), tmp).decision, "allow");
    });

    // 4. advance --to Preview fails before lock-contract, passes after lock-contract
    record("4. advance --to Preview fails before lock-contract and passes after lock-contract", () => {
      const pre = runGate(["advance", "--project", tmp, "--to", "Preview"], tmp);
      assert.equal(pre.status, 1, "advance --to Preview must fail without contract lock");

      fs.writeFileSync(path.join(tmp, "docs", "CONTRACT.md"), "# Contract v1\nroles: admin, user\n", "utf8");
      const lock = runGate(["lock-contract", "--project", tmp, "--file", "docs/CONTRACT.md", "--by", "owner"], tmp);
      assert.equal(lock.status, 0, lock.stderr);

      const post = runGate(["advance", "--project", tmp, "--to", "Preview"], tmp);
      assert.equal(post.status, 0, post.stderr);

      const previewCard = runGate(["next", "--project", tmp], tmp);
      assert.equal(previewCard.status, 0, previewCard.stderr);
      const cardLines = previewCard.stdout.trim().split(/\r?\n/);
      assert.ok(cardLines.length <= 20, `Preview next card exceeded 20 lines (${cardLines.length})`);
      assert.ok(previewCard.stdout.includes("/_preview living foundations"), "missing living /_preview objective");
      assert.ok(previewCard.stdout.includes("roadmap-scoped components"), "missing roadmap-scoped component constraint");
      assert.ok(previewCard.stdout.includes("unobstructed full-page"), "missing unobstructed full-page evidence cue");
      assert.ok(previewCard.stdout.includes("live URL"), "missing inspect live URL cue");

      // Commit Interview/ContractLock docs & .gitignore before entering Chunk build
      git(tmp, ["add", "docs/PROJECT.md", "docs/CONTRACT.md", ".gitignore"]);
      git(tmp, ["commit", "-m", "docs: project brief and locked contract"]);
    });

    // 5. Hook denies modifying locked docs/CONTRACT.md outside Pivot
    record("5. Hook denies modifying locked docs/CONTRACT.md outside Pivot", () => {
      const d = runHook(writePayload(tmp, "edit_file", "docs/CONTRACT.md"), tmp);
      assert.equal(d.decision, "deny");
      assert.ok(d.reason.includes("hash-locked") || d.reason.includes("Pivot"));
    });

    // 6. Preview approval + start-chunk + chunk file-scope enforcement
    record("6. Preview approval + start-chunk allows src/app.js and denies src/other.js", () => {
      assert.equal(
        runGate(["approve", "--project", tmp, "--scope", "Preview", "--owner-quote", "Preview approved"], tmp).status,
        0,
      );
      assert.equal(runGate(["advance", "--project", tmp, "--to", "Chunk"], tmp).status, 0);
      assert.equal(
        runGate(["start-chunk", "--project", tmp, "--id", "chunk-1", "--files", "src/app.js", "--ui"], tmp).status,
        0,
      );

      assert.equal(runHook(writePayload(tmp, "write_file", "src/other.js"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", "src/app.js"), tmp).decision, "allow");
      assert.equal(runHook(writePayload(tmp, "Edit", "src/app.js"), tmp).decision, "allow");
    });

    // 7. verify-chunk stale vs fresh visual evidence check -> AwaitingApproval
    record("7. verify-chunk rejects stale screenshot mtime and passes on fresh screenshot -> AwaitingApproval", () => {
      fs.mkdirSync(path.join(tmp, "src"), { recursive: true });
      fs.mkdirSync(path.join(tmp, ".sads", "evidence"), { recursive: true });
      const appPath = path.join(tmp, "src", "app.js");
      const shotPath = path.join(tmp, ".sads", "evidence", "chunk-1.png");
      fs.writeFileSync(appPath, "export const ok = true;\n", "utf8");
      fs.writeFileSync(shotPath, "fake-png-bytes", "utf8");

      // Backdate screenshot mtime by 60 seconds relative to src/app.js
      const appMtime = fs.statSync(appPath).mtimeMs;
      const staleTime = new Date(appMtime - 60_000);
      fs.utimesSync(shotPath, staleTime, staleTime);

      const staleRes = runGate(
        ["verify-chunk", "--project", tmp, "--evidence", ".sads/evidence/chunk-1.png"],
        tmp,
      );
      assert.equal(staleRes.status, 1, "verify-chunk must fail on stale evidence");

      // Update screenshot mtime to be newer than src/app.js
      const freshTime = new Date(appMtime + 5_000);
      fs.utimesSync(shotPath, freshTime, freshTime);

      // Confirm out-of-scope file change makes verify-chunk FAIL
      const roguePath = path.join(tmp, "src", "rogue.js");
      fs.writeFileSync(roguePath, "export const rogue = 1;\n", "utf8");
      const outScopeRes = runGate(
        ["verify-chunk", "--project", tmp, "--evidence", ".sads/evidence/chunk-1.png"],
        tmp,
      );
      assert.equal(outScopeRes.status, 1, "verify-chunk must fail on out-of-scope dirty file");
      fs.unlinkSync(roguePath);

      const freshRes = runGate(
        ["verify-chunk", "--project", tmp, "--evidence", ".sads/evidence/chunk-1.png"],
        tmp,
      );
      assert.equal(freshRes.status, 0, freshRes.stderr);
      const state = JSON.parse(fs.readFileSync(path.join(tmp, ".sads", "state.json"), "utf8"));
      assert.equal(state.phase, "AwaitingApproval");
      assert.equal(state.activeChunk.status, "awaiting_approval");
    });

    // 8. During AwaitingApproval, hook denies editing src/app.js or src/next.js
    record("8. Hook denies all code edits during AwaitingApproval", () => {
      assert.equal(runHook(writePayload(tmp, "edit_file", "src/app.js"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", "src/next.js"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", "docs/BUILD-STATE.md"), tmp).decision, "allow");
    });

    // 9. Anti-tamper tests
    record("9. Anti-tamper denies direct edits to state/hooks and shell bypasses", () => {
      assert.equal(runHook(writePayload(tmp, "write_file", ".sads/state.json"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", ".agents/hooks.json"), tmp).decision, "deny");
      assert.equal(runHook(writePayload(tmp, "write_file", ".git/hooks/pre-commit"), tmp).decision, "deny");
      assert.equal(runHook(shellPayload(tmp, "run_command", "echo '{}' > .sads/state.json"), tmp).decision, "deny");
      assert.equal(runHook(shellPayload(tmp, "Bash", "git commit --no-verify -m 'bypass'"), tmp).decision, "deny");
      assert.equal(runHook(shellPayload(tmp, "run_command", "git commit -n -m 'bypass'"), tmp).decision, "deny");
      assert.equal(runHook(shellPayload(tmp, "run_command", "npm test"), tmp).decision, "allow");
    });

    // 10. Corrupt .sads/state.json fail-closed test
    record("10. Corrupt .sads/state.json fails closed with valid JSON deny", () => {
      const statePath = path.join(tmp, ".sads", "state.json");
      const backup = fs.readFileSync(statePath, "utf8");
      try {
        fs.writeFileSync(statePath, "{corrupt json", "utf8");
        const d = runHook(writePayload(tmp, "write_file", "docs/PROJECT.md"), tmp);
        assert.equal(d.decision, "deny");
        assert.ok(d.reason.toLowerCase().includes("fail-closed"));
      } finally {
        fs.writeFileSync(statePath, backup, "utf8");
      }
    });

    // 11. approve --scope chunk-1 --owner-quote "Approved" --checkpoint
    record("11. approve creates git checkpoint tag and unlocks next start-chunk", () => {
      // Commit chunk-1 work before tagging
      git(tmp, ["add", "src/app.js"]);
      git(tmp, ["commit", "-m", "feat: chunk-1"]);

      const appRes = runGate(
        ["approve", "--project", tmp, "--scope", "chunk-1", "--owner-quote", "Approved", "--checkpoint"],
        tmp,
      );
      assert.equal(appRes.status, 0, appRes.stderr);

      const tags = git(tmp, ["tag", "--list", "sads-checkpoint-chunk-1-*"]);
      assert.ok(tags.length > 0, "expected sads-checkpoint-chunk-1-* tag");

      const nextChunk = runGate(
        ["start-chunk", "--project", tmp, "--id", "chunk-2", "--files", "src/next.js"],
        tmp,
      );
      assert.equal(nextChunk.status, 0, nextChunk.stderr);
      assert.equal(runHook(writePayload(tmp, "write_file", "src/next.js"), tmp).decision, "allow");
    });

    // 12. Legacy sads-gate.mjs invocation still works cleanly
    record("12. Legacy sads-gate.mjs flags (--project --state --expect-phase) still work", () => {
      fs.writeFileSync(
        path.join(tmp, "docs", "BUILD-STATE.md"),
        "Phase: Chunk\nArchetype: full-stack-app\nTrack: Standard\n",
        "utf8",
      );
      const leg = runGate(
        ["--project", tmp, "--state", "docs/BUILD-STATE.md", "--expect-phase", "Chunk"],
        tmp,
      );
      assert.equal(leg.status, 0, leg.stdout + leg.stderr);
      assert.ok(leg.stdout.includes("SADS GATE: PASS"));
    });

    console.log(`\nALL ${results.length}/12 HARD-RAIL TESTS PASSED`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main();
