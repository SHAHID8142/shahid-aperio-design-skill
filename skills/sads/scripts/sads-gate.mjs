#!/usr/bin/env node
/**
 * Deterministic SADS phase gate (zero-dependency Node port of
 * scripts/sads-gate.py, plus fact checks).
 *
 * Reads a project's docs/BUILD-STATE.md and checks recorded phase evidence,
 * then — at Gate/Ship — verifies facts the record claims: git HEAD and
 * dirty-tree state, lockfile presence for the project's manifest(s), and
 * the exit code of the declared check command, which is actually run.
 * This script does not judge quality; it prevents a prompt-only claim such
 * as "all gates passed" from advancing work when the record itself is
 * missing, blocked, contradictory, or not backed by the working tree.
 *
 * Recognised key/value lines (case-insensitive, bullets allowed), e.g.:
 *
 *     Phase: Gate
 *     Archetype: web-ui
 *     Track: Standard
 *     Chunk: 2 - Hero
 *     Checks: PASS - npm test, typecheck (output in LOG)
 *     Check command: npm test
 *     Evidence: commit abc123; test output in docs/LOG.md
 *     Owner approval: approved
 *     Preview: approved - preview.html
 *     Rollback: redeploy previous release
 *     Live verified: PASS
 *
 * Usage:
 *     node sads-gate.mjs [--project <dir>] [--state <path>]
 *         [--expect-phase <phase>] [--check-cmd "<cmd>"]...
 *         [--check-timeout <seconds>] [--json]
 *
 * Exit 0 = gate passes. Exit 1 = blocked / invalid record / failed fact
 * check. Exit 2 = usage error. Warnings and notes never fail the gate.
 *
 * Fact-check decisions (Gate/Ship only, unless noted):
 * - Git: HEAD hash and dirty count are reported. A dirty tree FAILS at
 *   Ship (what ships must be reproducible from HEAD) but only WARNS at
 *   Gate (the gate is a review point; owner corrections may legitimately
 *   still be uncommitted). The BUILD-STATE file itself is excluded from
 *   the dirty count — recording the gate must not make the gate
 *   impossible — and is reported separately when it is the only change.
 *   Not a git repository, git unavailable, or a repo with no commits yet
 *   warns at Gate and fails at Ship only in the no-commits case.
 * - Lockfiles: package.json (with dependencies), Cargo.toml, Gemfile,
 *   composer.json, and Pipfile require their lockfile; missing = FAIL.
 *   go.mod requires go.sum only when it has require lines. pyproject.toml
 *   fails only when it declares a locker ([tool.uv]/[tool.poetry]/
 *   [tool.pdm]) with no matching lock; otherwise a missing Python lock
 *   warns, because pyproject alone does not imply a locker. A
 *   dependency-free package.json needs no lockfile (note only).
 * - Check commands: every `--check-cmd` (repeatable) plus every
 *   `Check command:` line in BUILD-STATE (repeatable there too) is run
 *   via the shell in the project directory with a timeout (default
 *   600s); nonzero exit, timeout, or spawn failure = FAIL. Commands from
 *   BUILD-STATE run only at Gate/Ship; `--check-cmd` runs at any phase
 *   because passing it is explicit intent. CLI and state commands are
 *   unioned and de-duplicated; there is no override. If no check command
 *   is declared at Gate/Ship but package.json defines test/build
 *   scripts, that warns — the recorded PASS was not fact-checked.
 *
 * SECURITY: a check command is shell code taken from BUILD-STATE or the
 * command line. Only run this gate on projects you trust, exactly as you
 * would run their test suite.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PHASES = ["Interview", "Roadmap", "Preview", "Chunk", "Gate", "Ship"];
const ALIASES = {
  interview: "Interview",
  roadmap: "Roadmap",
  preview: "Preview",
  "component preview": "Preview",
  chunk: "Chunk",
  "chunk build": "Chunk",
  gate: "Gate",
  ship: "Ship",
  deploy: "Ship",
  launch: "Ship",
};
const EMPTY = new Set(["", "none", "n/a", "na", "pending", "tbd", "unknown", "-"]);
const FAIL_WORDS = /\b(fail|failed|blocked|blocker|not run|unverified)\b/i;
const PASS_WORDS = /\b(pass|passed|approved|verified|done|complete|ok)\b/i;

const USAGE =
  'Usage: node sads-gate.mjs [--project <dir>] [--state <path>] [--expect-phase <phase>] [--check-cmd "<cmd>"]... [--check-timeout <seconds>] [--json]';

const HELP = `${USAGE}

Deterministic SADS phase gate: BUILD-STATE evidence checks (all phases)
plus fact checks at Gate/Ship (git HEAD/dirty tree, lockfiles, and the
declared check command actually run).

Options:
  --project <dir>        Project root (default: current directory)
  --state <path>         BUILD-STATE path, relative to project unless
                         absolute (default: docs/BUILD-STATE.md)
  --expect-phase <phase> Fail unless recorded phase is exactly this phase
                         (${PHASES.join(", ")}; aliases accepted)
  --check-cmd "<cmd>"    Check command to run (repeatable, any phase).
                         Unioned with 'Check command:' lines in
                         BUILD-STATE, which run only at Gate/Ship.
  --check-timeout <sec>  Per-command timeout in seconds (default: 600)
  --json                 Emit JSON instead of text
  -h, --help             Show this help

Exit 0 = pass, 1 = blocked/failed, 2 = usage error.
Dirty tree: warn at Gate, fail at Ship (BUILD-STATE itself excluded).`;

// ---------------------------------------------------------------- args

function usageError(message) {
  console.error(`FAIL: ${message}`);
  console.error(USAGE);
  process.exit(2);
}

function parseArgs(argv) {
  const args = {
    project: ".",
    state: "docs/BUILD-STATE.md",
    expectPhase: null,
    checkCmds: [],
    checkTimeoutSec: 600,
    json: false,
  };
  const valueFlags = new Set([
    "--project",
    "--state",
    "--expect-phase",
    "--check-cmd",
    "--check-timeout",
  ]);
  for (let i = 0; i < argv.length; i++) {
    let flag = argv[i];
    let inlineValue = null;
    const eq = flag.indexOf("=");
    if (flag.startsWith("--") && eq > 2) {
      inlineValue = flag.slice(eq + 1);
      flag = flag.slice(0, eq);
    }
    if (flag === "-h" || flag === "--help") {
      console.log(HELP);
      process.exit(0);
    }
    if (flag === "--json") {
      if (inlineValue !== null) usageError("--json takes no value");
      args.json = true;
      continue;
    }
    if (!valueFlags.has(flag)) usageError(`unknown argument: ${argv[i]}`);
    const value = inlineValue !== null ? inlineValue : argv[++i];
    if (value === undefined) usageError(`${flag} requires a value`);
    switch (flag) {
      case "--project":
        args.project = value;
        break;
      case "--state":
        args.state = value;
        break;
      case "--expect-phase": {
        const phase = normalisePhase(value);
        if (!phase) {
          usageError(
            `--expect-phase must be one of: ${PHASES.join(", ")} (got: ${value})`,
          );
        }
        args.expectPhase = phase;
        break;
      }
      case "--check-cmd":
        if (!value.trim()) usageError("--check-cmd must not be empty");
        args.checkCmds.push(value);
        break;
      case "--check-timeout": {
        const seconds = Number(value);
        if (!Number.isFinite(seconds) || seconds <= 0) {
          usageError(`--check-timeout must be a positive number (got: ${value})`);
        }
        args.checkTimeoutSec = seconds;
        break;
      }
    }
  }
  return args;
}

// ------------------------------------------------------- BUILD-STATE parse

function parseFields(text) {
  const fields = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim().replace(/^[-*]+/, "").trim();
    const match = line.match(
      /^(?:\*\*)?([A-Za-z][A-Za-z /-]{1,40}?)(?:\*\*)?\s*:\s*(.+)$/,
    );
    if (match) {
      const key = match[1].trim().toLowerCase().replace(/\s+/g, " ");
      // First explicit value wins; later history must not overwrite state.
      if (!(key in fields)) {
        fields[key] = match[2].trim().replace(/^\*+|\*+$/g, "").trim();
      }
    }
  }
  return fields;
}

/** All `Check command:` / `Check commands:` lines, in order. Unlike other
 * fields, repeats are kept: a project may declare test and build. */
function parseCheckCommands(text) {
  const commands = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim().replace(/^[-*]+/, "").trim();
    const match = line.match(
      /^(?:\*\*)?check commands?(?:\*\*)?\s*:\s*(.+)$/i,
    );
    if (!match) continue;
    let value = match[1].trim().replace(/^\*+|\*+$/g, "").trim();
    if (value.startsWith("`") && value.endsWith("`") && value.length > 1) {
      value = value.slice(1, -1).trim();
    }
    if (meaningful(value)) commands.push(value);
  }
  return commands;
}

function normalisePhase(value) {
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z /-]/g, "")
    .trim()
    .replace(/\s+/g, " ");
  if (cleaned in ALIASES) return ALIASES[cleaned];
  for (const [alias, phase] of Object.entries(ALIASES)) {
    if (cleaned.startsWith(alias + " ") || cleaned.startsWith(alias + " -")) {
      return phase;
    }
  }
  return null;
}

function meaningful(value) {
  return Boolean(value && !EMPTY.has(value.trim().toLowerCase()));
}

// ---------------------------------------------------------------- helpers

function expandHome(p) {
  if (p === "~") return os.homedir();
  if (p.startsWith("~/")) return path.join(os.homedir(), p.slice(2));
  return p;
}

function realpathOrResolve(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    return path.resolve(p);
  }
}

function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

function readText(p) {
  return fs.readFileSync(p, "utf8");
}

function tail(text, maxLines = 20, maxChars = 2000) {
  const trimmed = (text || "").trimEnd();
  if (!trimmed) return "";
  let lines = trimmed.split(/\r?\n/);
  if (lines.length > maxLines) lines = ["[...]", ...lines.slice(-maxLines)];
  let out = lines.join("\n");
  if (out.length > maxChars) out = "[...]" + out.slice(-maxChars);
  return out;
}

// ------------------------------------------------------------ fact: git

function gitFact(project, statePath, phase, out) {
  const fact = {
    isRepo: false,
    root: null,
    head: null,
    headShort: null,
    dirtyCount: null,
    dirtyFiles: [],
    dirtyFilesTruncated: false,
    excludedDirtyFiles: [],
    error: null,
  };
  const run = (gitArgs) =>
    spawnSync("git", gitArgs, {
      cwd: project,
      encoding: "utf8",
      timeout: 30_000,
      maxBuffer: 16 * 1024 * 1024,
    });

  const inside = run(["rev-parse", "--is-inside-work-tree"]);
  if (inside.error) {
    fact.error =
      inside.error.code === "ENOENT"
        ? "git executable not found"
        : String(inside.error.message || inside.error);
    out.warnings.push(`git fact check unavailable: ${fact.error}`);
    return fact;
  }
  if (inside.status !== 0 || inside.stdout.trim() !== "true") {
    out.warnings.push(
      "not a git repository; HEAD and dirty-tree state not verified",
    );
    return fact;
  }
  fact.isRepo = true;

  const top = run(["rev-parse", "--show-toplevel"]);
  if (top.status === 0) fact.root = realpathOrResolve(top.stdout.trim());

  const head = run(["rev-parse", "HEAD"]);
  if (head.status === 0 && head.stdout.trim()) {
    fact.head = head.stdout.trim();
    fact.headShort = fact.head.slice(0, 12);
    out.passes.push(`git HEAD: ${fact.headShort}`);
  } else if (phase === "Ship") {
    out.failures.push("git repository has no commits (no HEAD) at Ship");
  } else {
    out.warnings.push("git repository has no commits yet (no HEAD)");
  }

  const status = run(["status", "--porcelain=v1", "--untracked-files=all"]);
  if (status.status !== 0) {
    fact.error = tail(status.stderr) || "git status failed";
    out.warnings.push(`git status failed: ${fact.error}`);
    return fact;
  }
  // The state file records the gate; its own uncommitted change must not
  // make the gate impossible. Everything else counts.
  const stateRel = fact.root
    ? path.relative(fact.root, statePath).split(path.sep).join("/")
    : null;
  const dirty = [];
  for (const line of status.stdout.split(/\r?\n/)) {
    if (!line) continue;
    let file = line.slice(3);
    const arrow = file.indexOf(" -> ");
    if (arrow !== -1) file = file.slice(arrow + 4);
    if (file.startsWith('"') && file.endsWith('"')) {
      try {
        file = JSON.parse(file);
      } catch {
        file = file.slice(1, -1);
      }
    }
    if (stateRel && file === stateRel) fact.excludedDirtyFiles.push(file);
    else dirty.push(file);
  }
  fact.dirtyCount = dirty.length;
  fact.dirtyFiles = dirty.slice(0, 100);
  fact.dirtyFilesTruncated = dirty.length > fact.dirtyFiles.length;

  if (fact.excludedDirtyFiles.length > 0) {
    out.notes.push(
      `BUILD-STATE itself is uncommitted (${fact.excludedDirtyFiles.join(", ")}); excluded from dirty count`,
    );
  }
  if (dirty.length === 0) {
    out.passes.push("git working tree clean (excluding BUILD-STATE)");
  } else {
    const sample = dirty.slice(0, 5).join(", ");
    const more = dirty.length > 5 ? `, +${dirty.length - 5} more` : "";
    const message = `git working tree dirty: ${dirty.length} file(s) (${sample}${more})`;
    if (phase === "Ship") {
      out.failures.push(`${message} — commit before Ship so HEAD is what ships`);
    } else {
      out.warnings.push(
        `${message} — allowed at Gate, must be committed before Ship`,
      );
    }
  }
  return fact;
}

// ------------------------------------------------------- fact: lockfiles

const LOCK_RULES = [
  {
    manifest: "package.json",
    locks: [
      "package-lock.json",
      "npm-shrinkwrap.json",
      "pnpm-lock.yaml",
      "yarn.lock",
      "bun.lockb",
      "bun.lock",
    ],
  },
  { manifest: "Cargo.toml", locks: ["Cargo.lock"] },
  { manifest: "Gemfile", locks: ["Gemfile.lock"] },
  { manifest: "composer.json", locks: ["composer.lock"] },
  { manifest: "Pipfile", locks: ["Pipfile.lock"] },
  { manifest: "go.mod", locks: ["go.sum"], conditional: "go-requires" },
  {
    manifest: "pyproject.toml",
    locks: ["uv.lock", "poetry.lock", "pdm.lock"],
    conditional: "python-locker",
  },
];

function lockfileFacts(project, packageJson, out) {
  const facts = [];
  let sawManifest = false;
  for (const rule of LOCK_RULES) {
    const manifestPath = path.join(project, rule.manifest);
    if (!isFile(manifestPath)) continue;
    sawManifest = true;
    const found = rule.locks.find((lock) => isFile(path.join(project, lock)));
    const entry = {
      manifest: rule.manifest,
      lockfile: found || null,
      required: true,
    };
    facts.push(entry);
    if (found) {
      out.passes.push(`lockfile present: ${found} (for ${rule.manifest})`);
      continue;
    }
    // No lockfile: decide fail vs warn vs note per ecosystem.
    if (rule.manifest === "package.json") {
      if (packageJson && !packageJson.hasDependencies) {
        entry.required = false;
        out.notes.push(
          "package.json has no dependencies; lockfile not required",
        );
      } else {
        out.failures.push(
          `package.json present but no lockfile (expected one of: ${rule.locks.join(", ")})`,
        );
      }
    } else if (rule.conditional === "go-requires") {
      const text = readText(manifestPath);
      if (/^require[\s(]/m.test(text)) {
        out.failures.push("go.mod has require lines but go.sum is missing");
      } else {
        entry.required = false;
        out.notes.push("go.mod has no requires; go.sum not required");
      }
    } else if (rule.conditional === "python-locker") {
      const text = readText(manifestPath);
      const locker = text.match(/\[tool\.(uv|poetry|pdm)[\].]/);
      if (locker) {
        out.failures.push(
          `pyproject.toml declares [tool.${locker[1]}] but no lockfile (expected one of: ${rule.locks.join(", ")})`,
        );
      } else {
        entry.required = false;
        out.warnings.push(
          "pyproject.toml present with no Python lockfile (uv.lock/poetry.lock/pdm.lock); reproducible installs not verified",
        );
      }
    } else {
      out.failures.push(
        `${rule.manifest} present but ${rule.locks.join("/")} is missing`,
      );
    }
  }
  if (!sawManifest) {
    out.notes.push("no package manifest found; lockfile check not applicable");
  }
  return facts;
}

function readPackageJson(project, out) {
  const pkgPath = path.join(project, "package.json");
  if (!isFile(pkgPath)) return null;
  let parsed;
  try {
    parsed = JSON.parse(readText(pkgPath));
  } catch (err) {
    out.failures.push(`package.json is not valid JSON: ${err.message}`);
    return { invalid: true, hasDependencies: true, scripts: {} };
  }
  const depCount = ["dependencies", "devDependencies", "optionalDependencies"]
    .reduce(
      (n, key) =>
        n +
        (parsed[key] && typeof parsed[key] === "object"
          ? Object.keys(parsed[key]).length
          : 0),
      0,
    );
  const hasWorkspaces = Boolean(
    parsed.workspaces &&
      (Array.isArray(parsed.workspaces)
        ? parsed.workspaces.length > 0
        : Array.isArray(parsed.workspaces.packages) &&
          parsed.workspaces.packages.length > 0),
  );
  return {
    invalid: false,
    hasDependencies: depCount > 0 || hasWorkspaces,
    scripts:
      parsed.scripts && typeof parsed.scripts === "object"
        ? parsed.scripts
        : {},
  };
}

// -------------------------------------------------- fact: check commands

function runCheckCommands(commands, project, timeoutSec, out) {
  const facts = [];
  for (const { command, source } of commands) {
    const started = Date.now();
    const result = spawnSync(command, {
      shell: true,
      cwd: project,
      encoding: "utf8",
      timeout: timeoutSec * 1000,
      maxBuffer: 16 * 1024 * 1024,
    });
    const durationMs = Date.now() - started;
    const timedOut = Boolean(
      result.error && result.error.code === "ETIMEDOUT",
    );
    const exitCode = typeof result.status === "number" ? result.status : null;
    const outputTail = tail(
      [result.stdout, result.stderr].filter(Boolean).join("\n"),
    );
    facts.push({
      command,
      source,
      exitCode,
      signal: result.signal || null,
      timedOut,
      durationMs,
      outputTail,
    });
    const secs = (durationMs / 1000).toFixed(1);
    if (timedOut) {
      out.failures.push(
        `check command timed out after ${timeoutSec}s: ${command}` +
          (outputTail ? `\n${indent(outputTail)}` : ""),
      );
    } else if (result.error) {
      out.failures.push(
        `check command could not run: ${command} (${result.error.message})`,
      );
    } else if (exitCode !== 0) {
      out.failures.push(
        `check command failed (exit ${exitCode}, ${secs}s): ${command}` +
          (outputTail ? `\n${indent(outputTail)}` : ""),
      );
    } else {
      out.passes.push(
        `check command passed (exit 0, ${secs}s): ${command}`,
      );
    }
  }
  return facts;
}

function indent(text) {
  return text
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");
}

// ------------------------------------------------------------------- main

function main() {
  const args = parseArgs(process.argv.slice(2));
  const project = realpathOrResolve(expandHome(args.project));
  let statePath = expandHome(args.state);
  if (!path.isAbsolute(statePath)) statePath = path.join(project, statePath);
  statePath = realpathOrResolve(statePath);

  const out = { passes: [], warnings: [], notes: [], failures: [] };
  const facts = {
    git: null,
    lockfiles: [],
    checkCommands: [],
    packageScripts: [],
  };
  let fields = {};
  let phase = null;
  let stateCheckCommands = [];

  if (!isFile(statePath)) {
    out.failures.push(`missing state file: ${statePath}`);
  } else {
    const text = readText(statePath);
    fields = parseFields(text);
    stateCheckCommands = parseCheckCommands(text);
    phase = normalisePhase(fields.phase || "");
    if (phase === null) {
      out.failures.push(
        "Phase is missing or not one of: " + PHASES.join(", "),
      );
    } else {
      out.passes.push(`phase recorded: ${phase}`);
      if (args.expectPhase && phase !== args.expectPhase) {
        out.failures.push(
          `expected phase ${args.expectPhase}, recorded ${phase}`,
        );
      }
    }

    // Explicit failure anywhere in a current-state check field blocks.
    for (const key of ["checks", "check", "gate", "verification", "tests", "test"]) {
      const value = fields[key];
      if (value && FAIL_WORDS.test(value)) {
        out.failures.push(`${key} records failure/blocker: ${value}`);
      }
    }

    if (phase && PHASES.indexOf(phase) >= PHASES.indexOf("Roadmap")) {
      if (isFile(path.join(project, "docs", "PROJECT.md"))) {
        out.passes.push("docs/PROJECT.md exists");
      } else {
        out.failures.push(
          "phase is Roadmap or later but docs/PROJECT.md is missing",
        );
      }
    }

    const archetype = (fields.archetype || "").toLowerCase();
    if (
      phase === "Preview" &&
      ["web-ui", "web ui", "full-stack", "full stack"].includes(archetype)
    ) {
      const preview = fields.preview || "";
      if (meaningful(preview) && PASS_WORDS.test(preview)) {
        out.passes.push("web-ui preview recorded approved");
      } else {
        out.failures.push(
          "web-ui Preview phase requires 'Preview: approved - <file>'",
        );
      }
    } else if (phase === "Preview" && archetype) {
      out.passes.push(`HTML preview not required for archetype: ${archetype}`);
    }

    if (phase === "Gate" || phase === "Ship") {
      const checks = fields.checks || fields.verification || fields.tests;
      if (
        meaningful(checks) &&
        PASS_WORDS.test(checks || "") &&
        !FAIL_WORDS.test(checks || "")
      ) {
        out.passes.push("checks recorded PASS");
      } else {
        out.failures.push(
          "Gate/Ship requires 'Checks: PASS - <commands/output location>'",
        );
      }

      if (meaningful(fields.evidence)) {
        out.passes.push("evidence recorded");
      } else {
        out.failures.push("Gate/Ship requires a non-empty Evidence line");
      }
    }

    if (phase === "Gate") {
      const approval = fields["owner approval"] || fields.approval;
      if (
        meaningful(approval) &&
        /\b(approved|corrections|waived)\b/i.test(approval || "")
      ) {
        out.passes.push("owner gate decision recorded");
      } else {
        out.failures.push(
          "Gate requires 'Owner approval: approved|corrections|waived + risk'",
        );
      }
    }

    if (phase === "Ship") {
      if (meaningful(fields.rollback)) {
        out.passes.push("rollback recorded");
      } else {
        out.failures.push("Ship requires a non-empty Rollback line");
      }
      const live = fields["live verified"] || fields["live verification"];
      if (
        meaningful(live) &&
        PASS_WORDS.test(live || "") &&
        !FAIL_WORDS.test(live || "")
      ) {
        out.passes.push("live verification recorded PASS");
      } else {
        out.failures.push(
          "Ship requires 'Live verified: PASS - <what was checked>'",
        );
      }
    }
  }

  // ---------------------------------------------------------- fact checks
  const atGateOrShip = phase === "Gate" || phase === "Ship";
  if (phase === null) {
    if (args.checkCmds.length > 0 || stateCheckCommands.length > 0) {
      out.notes.push(
        "fact checks skipped: no valid recorded phase to gate against",
      );
    }
  } else {
    const packageJson = atGateOrShip ? readPackageJson(project, out) : null;
    if (packageJson) facts.packageScripts = Object.keys(packageJson.scripts);

    if (atGateOrShip) {
      facts.git = gitFact(project, statePath, phase, out);
      facts.lockfiles = lockfileFacts(project, packageJson, out);
    }

    const commands = [];
    const seen = new Set();
    for (const command of args.checkCmds) {
      if (!seen.has(command)) {
        seen.add(command);
        commands.push({ command, source: "cli" });
      }
    }
    if (atGateOrShip) {
      for (const command of stateCheckCommands) {
        if (!seen.has(command)) {
          seen.add(command);
          commands.push({ command, source: "state" });
        }
      }
    } else if (stateCheckCommands.length > 0) {
      out.notes.push(
        `check command declared in BUILD-STATE but not run before Gate/Ship: ${stateCheckCommands.join("; ")} (pass --check-cmd to run it now)`,
      );
    }

    if (commands.length > 0) {
      facts.checkCommands = runCheckCommands(
        commands,
        project,
        args.checkTimeoutSec,
        out,
      );
    } else if (atGateOrShip) {
      const scripts = packageJson
        ? ["test", "build"].filter((name) => packageJson.scripts[name])
        : [];
      if (scripts.length > 0) {
        const placeholder = scripts.filter((name) =>
          /no test specified/i.test(packageJson.scripts[name]),
        );
        out.warnings.push(
          `no check command declared, so the recorded PASS was not fact-checked; package.json defines script(s): ${scripts.join(", ")} — declare 'Check command: npm ${scripts.includes("test") ? "test" : "run build"}' in BUILD-STATE or pass --check-cmd` +
            (placeholder.length > 0
              ? ` (note: ${placeholder.join(", ")} is the npm placeholder that always fails)`
              : ""),
        );
      } else {
        out.notes.push(
          "no check command declared; recorded checks were not fact-checked",
        );
      }
    }
  }

  const result = {
    ok: out.failures.length === 0,
    phase,
    state: statePath,
    project,
    passes: out.passes,
    warnings: out.warnings,
    notes: out.notes,
    failures: out.failures,
    facts,
  };
  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    for (const item of out.passes) console.log(`PASS: ${item}`);
    for (const item of out.warnings) console.log(`WARN: ${item}`);
    for (const item of out.notes) console.log(`NOTE: ${item}`);
    for (const item of out.failures) console.log(`FAIL: ${item}`);
    console.log(out.failures.length === 0 ? "SADS GATE: PASS" : "SADS GATE: FAIL");
  }
  return out.failures.length === 0 ? 0 : 1;
}

process.exit(main());
