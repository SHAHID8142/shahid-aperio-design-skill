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
 *     Preview evidence: /_preview route screenshot docs/preview.png
 *     Evidence commit: <7-40 char HEAD sha the evidence was run on>
 *     (Ship also: Approval id / Approved by / Approval scope /
 *      Approved commit / Approved at / Decision / Risk acknowledged)
 *     Rollback: redeploy previous release
 *     Live verified: PASS
 *
 * Usage:
 *     node sads-gate.mjs [--project <dir>] [--state <path>]
 *         [--expect-phase <phase>] [--check-cmd "<cmd>"]...
 *         [--trust-project] [--check-timeout <seconds>] [--json]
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
 * SECURITY: BUILD-STATE is untrusted input (a cloned repo can plant a
 * 'Check command:' line). Only allowlisted check commands run by
 * default (npm/pnpm/yarn/bun test|build|lint|typecheck, pytest,
 * cargo test, go test, make test; no shell metacharacters). Anything
 * else FAILS without running unless the operator passes the exact
 * command again via --allow-cmd "<cmd>". Approval parsing is strict:
 * only 'approved' passes; 'not approved', 'corrections', 'pending',
 * 'rejected' FAIL; 'waived' needs scope + risk + approver fields.
 * Ship requires a structured approval record bound to HEAD. Evidence
 * must name the commit it was produced on (stale evidence FAILS).
 * Optional .sads/state.json is a GENERATED mirror of BUILD-STATE
 * (canonical human record; never hand-edit the mirror, regenerate
 * it); disagreement FAILS. Approval fields in BUILD-STATE are a
 * record, not proof of owner identity — the operator/owner
 * confirmation in chat/tool/CI is the approval event; the gate
 * only checks the record is complete and commit-bound.
 * Preview guard (Ship only): a framework /_preview route must 404 in
 * production (NODE_ENV/env guard) and carry noindex; an unguarded
 * preview route in source, or a preview page in built output, FAILS.
 * Live Steer guard (Ship only): the dev overlay (__sads/overlay,
 * sads-steer, __sadsSteer, steer.jsonl) must not ship — any marker in
 * built/public output FAILS, and a source marker passes only behind a
 * dev-only guard (NODE_ENV !== 'production', import.meta.env.DEV,
 * apply:'serve'). A steer journal without .sads/ in .gitignore FAILS.
 */

import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PHASES = [
  "Interview",
  "Roadmap",
  "ContractLock",
  "Preview",
  "Chunk",
  "AwaitingApproval",
  "Gate",
  "Ship",
];
const ALIASES = {
  interview: "Interview",
  roadmap: "Roadmap",
  contractlock: "ContractLock",
  "contract lock": "ContractLock",
  "contract-lock": "ContractLock",
  preview: "Preview",
  "component preview": "Preview",
  chunk: "Chunk",
  "chunk build": "Chunk",
  awaitingapproval: "AwaitingApproval",
  "awaiting approval": "AwaitingApproval",
  "awaiting-approval": "AwaitingApproval",
  gate: "Gate",
  ship: "Ship",
  deploy: "Ship",
  launch: "Ship",
  pivot: "Pivot",
};
const VALID_ARCHETYPES = [
  "web-site",
  "full-stack-app",
  "api-backend",
  "desktop-webview",
  "desktop-native-plugin",
  "mobile-app",
  "cli-or-automation",
  "print-docs",
];
const CONTRACT_FREE_ARCHETYPES = new Set(["web-site", "cli-or-automation"]);
const SUBCOMMANDS = new Set([
  "init",
  "init-hooks",
  "next",
  "advance",
  "lock-contract",
  "start-chunk",
  "verify-chunk",
  "approve",
]);
const EMPTY = new Set(["", "none", "n/a", "na", "pending", "tbd", "unknown", "-"]);
const FAIL_WORDS = /\b(fail|failed|blocked|blocker|not run|unverified)\b/i;
const PASS_WORDS = /\b(pass|passed|approved|verified|done|complete|ok)\b/i;

const USAGE =
  'Usage: node sads-gate.mjs [<subcommand> [options]] | [--project <dir>] [--state <path>] [--expect-phase <phase>] [--check-cmd "<cmd>"]... [--allow-cmd "<cmd>"]... [--check-timeout <seconds>] [--json]';

const HELP = `${USAGE}

Deterministic SADS phase gate & hard-rail state machine.

Subcommands:
  init --project <dir> --archetype <type> [--install-hooks]
      Initialize .sads/state.json (Interview), .gitignore, and optional hooks.
  init-hooks --project <dir>
      Install/merge .agents/hooks.json pointing PreToolUse to sads-hook.mjs.
  next --project <dir> [--json]
      Print a compact 10-15 line Just-In-Time Phase Card for the current phase.
  advance --project <dir> --to <phase>
      Enforce legal transition & disk prerequisites to move to <phase>.
  lock-contract --project <dir> [--file docs/CONTRACT.md] [--by owner]
      Hash-lock the contract file (sha256) in .sads/state.json and audit log.
  start-chunk --project <dir> --id <id> --files <p1,p2,...> [--ui]
      Open a scoped chunk after preview approval & valid contract lock.
  verify-chunk --project <dir> [--check-cmd "<cmd>"]... [--allow-cmd "<cmd>"]... [--trust-project] [--evidence <path>]...
      Enforce chunk file scope, run checks, require fresh evidence, move to AwaitingApproval.
  approve --project <dir> --scope <Preview|chunk-id|Gate|Ship> --owner-quote "<text>" [--checkpoint]
      Record owner approval in audit log, unlock next step, optional git tag.

Legacy / Gate-Ship Options:
  --project <dir>        Project root (default: current directory)
  --state <path>         BUILD-STATE path, relative to project unless
                         absolute (default: docs/BUILD-STATE.md)
  --expect-phase <phase> Fail unless recorded phase is exactly this phase
                         (${PHASES.join(", ")}; aliases accepted)
  --check-cmd "<cmd>"    Check command to run (repeatable, any phase).
                         Unioned with 'Check command:' lines in
                         BUILD-STATE, which run only at Gate/Ship.
  --allow-cmd "<cmd>"    Explicitly authorise one exact non-allowlisted
                         check command (repeatable). Without it, only
                         allowlisted test/build/lint/typecheck
                         commands run; anything else FAILS unrun.
  --trust-project        Operator confirms this is their own trusted
                         project: BUILD-STATE check commands may run
                         (allowlist still applies). Without it, state-
                         sourced commands FAIL unrun — an allowlisted
                         'npm test' still executes project lifecycle
                         scripts, so untrusted repos need a sandbox.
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
    allowCmds: [],
    checkTimeoutSec: 600,
    json: false,
    trustProject: false,
  };
  const valueFlags = new Set([
    "--project",
    "--state",
    "--expect-phase",
    "--check-cmd",
    "--allow-cmd",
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
    if (flag === "--trust-project") {
      if (inlineValue !== null) usageError("--trust-project takes no value");
      args.trustProject = true;
      continue;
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
      case "--allow-cmd":
        if (!value.trim()) usageError("--allow-cmd must not be empty");
        args.allowCmds.push(value.trim());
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


// ------------------------------------------------- approval (strict)

/** Strict approval decision. Only an unambiguous 'approved' passes.
 * 'not approved' / 'corrections' / 'pending' / 'rejected' FAIL — the
 * old /\b(approved|corrections|waived)\b/ passed all of those.
 * 'waived' passes only with scope + risk + approver recorded. */
function approvalDecision(value, fields) {
  if (!meaningful(value)) return { ok: false, reason: "missing" };
  const v = value.trim().toLowerCase();
  if (/\b(not approved|unapproved|corrections?|pending|rejected|denied|awaiting|conditional|changes requested)\b/.test(v)) {
    return { ok: false, reason: `decision is not an approval: ${value}` };
  }
  if (/^waived\b/.test(v) || /\bwaiver\b/.test(v)) {
    const scope = fields["waiver scope"] || fields["approval scope"] || fields.scope;
    const risk = fields["waiver risk"] || fields["approval risk"] || fields["risk acknowledged"] || fields.risk;
    const approver = fields["waiver approver"] || fields["approved by"] || fields.approver;
    const missing = [
      !meaningful(scope) && "scope",
      !meaningful(risk) && "risk",
      !meaningful(approver) && "approver",
    ].filter(Boolean);
    if (missing.length) {
      return { ok: false, reason: `waiver missing ${missing.join(" + ")} (record 'Waiver scope:', 'Waiver risk:', 'Waiver approver:')` };
    }
    return { ok: true, kind: "waived" };
  }
  if (/^approved\b/.test(v)) return { ok: true, kind: "approved" };
  return { ok: false, reason: `decision must start with 'approved' (or 'waived' + scope/risk/approver): ${value}` };
}

// ------------------------------------------------ check-command allowlist

const ALLOWLIST = [
  /^(npm|pnpm|yarn|bun)( run)? (test|build|lint|typecheck)([:.-][\w.-]+)?( -- [\w ./:=@-]+)?$/,
  /^(python3? -m )?pytest( [\w ./:=@-]+)?$/,
  /^cargo test( -- [\w ./:=@-]+)?$/,
  /^go test( [\w ./:=@-]+)?$/,
  /^make test$/,
];
const SHELL_META = /[;&|><`$()\\\n\r]/;

function commandAllowed(command, allowCmds) {
  const cmd = command.trim();
  if (allowCmds.includes(cmd)) return { ok: true, via: "--allow-cmd" };
  if (!SHELL_META.test(cmd) && ALLOWLIST.some((re) => re.test(cmd))) {
    return { ok: true, via: "allowlist" };
  }
  return { ok: false };
}

// ------------------------------------------------ preview evidence

const PREVIEW_RULES = [
  { archetypes: ["web-site", "web-ui", "full-stack-app", "full-stack", "desktop-webview"],
    label: "rendered preview (/_preview route, preview file, or screenshot)",
    test: (t) => /(_preview|preview\.html|screenshot|rendered|\.png|\.jpe?g)/i.test(t) },
  { archetypes: ["api-backend"],
    label: "API contract preview (OpenAPI/schema + sample request/response)",
    test: (t) => /(openapi|schema|contract)/i.test(t) && /(sample|example|request|response)/i.test(t) },
  { archetypes: ["cli-or-automation", "cli-tool", "automation-script"],
    label: "command preview (--help output + sample/dry run)",
    test: (t) => /(help|usage)/i.test(t) && /(sample|dry[- ]run|example run)/i.test(t) },
  { archetypes: ["desktop-native-plugin", "desktop-plugin"],
    label: "host-surface preview (host mock/screenshot)",
    test: (t) => /(host|mock|screenshot|in[- ]host)/i.test(t) },
  { archetypes: ["mobile-app"],
    label: "device preview (simulator/device/emulator screens)",
    test: (t) => /(simulator|device|emulator|story)/i.test(t) },
  { archetypes: ["print-docs", "printable-docs", "printable"],
    label: "print preview (exported PDF + preflight)",
    test: (t) => /pdf/i.test(t) && /preflight/i.test(t) },
];

function previewEvidenceCheck(fields, phase, out, project) {
  const archetype = (fields.archetype || "").trim().toLowerCase();
  // Separate fields: 'Preview:' never doubles as evidence or approval.
  const evidence = fields["preview evidence"] || "";
  if (!archetype) {
    out.failures.push(`${phase} requires 'Archetype:' recorded so preview evidence can be checked`);
    return;
  }
  const rule = PREVIEW_RULES.find((r) => r.archetypes.includes(archetype));
  if (!rule) {
    out.failures.push(`unknown archetype '${archetype}'; preview evidence rule undefined — reclassify (web-site/full-stack-app/api-backend/desktop-webview/desktop-native-plugin/mobile-app/cli-or-automation/print-docs)`);
    return;
  }
  if (meaningful(evidence) && rule.test(evidence)) {
    // Evidence itself, not its description: named artifact must exist.
    const refs = (evidence.match(/[\w@./-]+\.(?:png|jpe?g|webp|pdf|json|ya?ml|md|txt|log|html)/gi) || [])
      .map((r) => r.replace(/^[.(]+|[).,;]+$/g, ""));
    const missing = refs.filter((r) => !isFile(path.join(project, r)));
    if (!refs.length) {
      out.failures.push(`${phase} preview evidence names no artifact file — record the screenshot/PDF/schema/sample file path (e.g. 'Preview evidence: screenshot docs/preview.png'); text alone is not evidence`);
    } else if (missing.length) {
      out.failures.push(`${phase} preview artifact missing on disk: ${missing.join(", ")} (evidence text without the artifact does not pass)`);
    } else {
      out.passes.push(`preview evidence artifact verified for ${archetype}: ${refs.join(", ")}`);
    }
  } else {
    out.failures.push(`${phase} requires 'Preview evidence:' for ${archetype} — ${rule.label} (got: ${evidence || "none"})`);
  }
}


// ------------------------------------------- fact: /_preview guard (Ship)

/** A framework /_preview route is dev-only surface. At Ship it must be
 * production-guarded (env check + 404/notFound) and noindexed, in its
 * own file or in a global middleware/config guard that names _preview.
 * A preview page inside built output (dist/build/out/.next/public)
 * ships live by definition and FAILS; a built manifest naming
 * _preview passes only when a guarded source route explains it.
 * Docs/markdown/tests mentioning /_preview are not routes. */
const PREVIEW_SKIP_DIRS = new Set([
  ".git", "node_modules", ".turbo", ".cache", "coverage", "vendor",
  ".venv", "__pycache__",
]);
const PREVIEW_BUILT_DIRS = new Set([".next", "dist", "build", "out", ".output"]);
const PREVIEW_CODE_EXT = new Set([
  ".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".astro", ".vue",
  ".svelte", ".json", ".toml", ".yaml", ".yml",
]);

function previewGuardParts(text) {
  return {
    env: /(NODE_ENV\s*(?:!==?|===?)\s*['"]production['"]|import\.meta\.env\.(?:DEV|PROD)|(?:SADS_)?(?:ENABLE_|ALLOW_)?PREVIEW)/.test(text),
    notFound: /(notFound\s*\(|status\s*[:=]\s*404|error\s*\(\s*404|throw\s+404|return\s+404|Response\([^)]*404)/.test(text),
    noindex: /(X-Robots-Tag|noindex|robots\s*:\s*\{[^}]*index\s*:\s*false)/i.test(text),
  };
}

function previewGuardCheck(project, out) {
  const fact = { routes: [], guarded: [], unguarded: [], builtArtifacts: [] };
  const candidates = [];
  const globalGuards = [];
  const builtManifests = [];
  let scanned = 0;
  const stack = [project];
  while (stack.length && scanned < 20000) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(project, full).split(path.sep).join("/");
      const segments = rel.split("/");
      if (entry.isDirectory()) {
        if (!PREVIEW_SKIP_DIRS.has(entry.name)) stack.push(full);
        continue;
      }
      if (!entry.isFile()) continue;
      scanned += 1;
      const ext = path.extname(entry.name).toLowerCase();
      const inBuilt = segments.some((s) => PREVIEW_BUILT_DIRS.has(s));
      const isPreviewPath =
        segments.includes("_preview") || entry.name.startsWith("_preview.");
      if (isPreviewPath && (inBuilt || segments[0] === "public")) {
        fact.builtArtifacts.push(rel);
        continue;
      }
      let size = 0;
      try {
        size = fs.statSync(full).size;
      } catch {
        continue;
      }
      if (size > 2 * 1024 * 1024) continue;
      if (inBuilt) {
        if (/manifest|routes|app-paths/i.test(entry.name) && ext === ".json") {
          const text = readText(full);
          if (text.includes("_preview")) builtManifests.push(rel);
        }
        continue;
      }
      if (!PREVIEW_CODE_EXT.has(ext) && entry.name !== "_headers") continue;
      if (/(^|\/)(docs?|tests?|__tests__|fixtures?|mocks?)\//.test(rel) ||
          /\.(test|spec|stories)\./.test(entry.name) ||
          rel.includes("sads-gate") || rel === "docs/BUILD-STATE.md") {
        continue;
      }
      const text = readText(full);
      const namesPreview = text.includes("/_preview") || text.includes("_preview");
      if (!namesPreview && !isPreviewPath) continue;
      const isGlobalGuardFile =
        /(^|\/)(middleware|proxy)\.[a-z]+$/.test(rel) ||
        /(^|\/)(next|astro|vite|nuxt|svelte)\.config\.[a-z]+$/.test(rel) ||
        ["_headers", "vercel.json", "netlify.toml"].includes(entry.name);
      if (isGlobalGuardFile && namesPreview) globalGuards.push(text);
      if (isPreviewPath || text.includes("/_preview")) {
        candidates.push({ rel, text });
      }
    }
  }

  const globalCover = globalGuards.some((text) => {
    const parts = previewGuardParts(text);
    return parts.env && parts.notFound && parts.noindex;
  });
  for (const { rel, text } of candidates) {
    fact.routes.push(rel);
    const parts = previewGuardParts(text);
    if (globalCover || (parts.env && parts.notFound && parts.noindex)) {
      fact.guarded.push(rel);
    } else {
      const missing = [
        parts.env ? null : "production env guard (NODE_ENV !== 'production')",
        parts.notFound ? null : "404/notFound response in production",
        parts.noindex ? null : "noindex (X-Robots-Tag / robots metadata)",
      ].filter(Boolean);
      fact.unguarded.push({ file: rel, missing });
    }
  }

  if (fact.builtArtifacts.length) {
    out.failures.push(
      `preview leak: /_preview page inside built/public output ships live: ${fact.builtArtifacts.join(", ")} — remove it or keep preview out of the production artifact`,
    );
  }
  for (const { file, missing } of fact.unguarded) {
    out.failures.push(
      `unguarded /_preview route at Ship: ${file} is missing ${missing.join(" + ")} — preview routes must 404 in production and carry noindex, or be removed before Ship`,
    );
  }
  if (builtManifests.length && fact.guarded.length === 0 && !globalCover) {
    out.failures.push(
      `preview leak: built manifest names a /_preview route with no guarded source route: ${builtManifests.join(", ")}`,
    );
  } else if (builtManifests.length) {
    out.notes.push(
      `built manifest names /_preview (${builtManifests.join(", ")}); guarded source route returns 404 in production`,
    );
  }
  if (fact.guarded.length) {
    out.passes.push(
      `/_preview route production-guarded (404 + noindex): ${fact.guarded.join(", ")}`,
    );
  } else if (!candidates.length && !fact.builtArtifacts.length && !builtManifests.length) {
    out.notes.push("no /_preview route found in source or built output");
  }
  return fact;
}

// ------------------------------------------- fact: Live Steer leak (Ship)

/** The Live Steer overlay is dev-only surface, like /_preview. A marker
 * in built/public output ships live and FAILS. A source marker passes
 * only behind a dev-only guard in the same file. Docs/tests/fixtures
 * and the steer/gate scripts themselves are not leaks. A steer journal
 * in a git project without `.sads/` in .gitignore FAILS (git pollution:
 * the queue would be committed or trip the clean-tree check; steer
 * serve auto-adds the entry, so this only fires when bypassed). */
const STEER_MARKER = /(__sads\/overlay|sads-steer|__sadsSteer|SADS Live Steer overlay|steer\.jsonl)/;
const STEER_DEV_GUARD = /(NODE_ENV\s*!==?\s*['"]production['"]|NODE_ENV\s*===?\s*['"]development['"]|import\.meta\.env\.DEV|apply\s*:\s*['"]serve['"]|command\s*===?\s*['"]serve['"])/;

function steerLeakCheck(project, out) {
  const fact = { builtLeaks: [], unguarded: [], guarded: [], journalUngitignored: false };
  let scanned = 0;
  const stack = [project];
  while (stack.length && scanned < 20000) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(project, full).split(path.sep).join("/");
      const segments = rel.split("/");
      if (entry.isDirectory()) {
        if (!PREVIEW_SKIP_DIRS.has(entry.name) && entry.name !== ".sads") stack.push(full);
        continue;
      }
      if (!entry.isFile()) continue;
      scanned += 1;
      const ext = path.extname(entry.name).toLowerCase();
      const inBuilt = segments.some((s) => PREVIEW_BUILT_DIRS.has(s)) || segments[0] === "public";
      if (!PREVIEW_CODE_EXT.has(ext) && ext !== ".html" && entry.name !== "_headers") continue;
      if (/(^|\/)(docs?|tests?|__tests__|fixtures?|mocks?)\//.test(rel) ||
          /\.(test|spec|stories)\./.test(entry.name) ||
          rel.includes("sads-gate") || rel.includes("sads-steer") ||
          rel === "docs/BUILD-STATE.md") {
        continue;
      }
      let size = 0;
      try {
        size = fs.statSync(full).size;
      } catch {
        continue;
      }
      if (size > 2 * 1024 * 1024) continue;
      const text = readText(full);
      if (!STEER_MARKER.test(text)) continue;
      if (inBuilt) fact.builtLeaks.push(rel);
      else if (STEER_DEV_GUARD.test(text)) fact.guarded.push(rel);
      else fact.unguarded.push(rel);
    }
  }
  const journal = path.join(project, ".sads", "steer.jsonl");
  if (fs.existsSync(journal) && fs.existsSync(path.join(project, ".git"))) {
    const gi = path.join(project, ".gitignore");
    const lines = fs.existsSync(gi) ? readText(gi).split("\n").map((l) => l.trim()) : [];
    if (!lines.some((l) => [".sads", ".sads/", "/.sads", "/.sads/"].includes(l))) {
      fact.journalUngitignored = true;
    }
  }
  if (fact.builtLeaks.length) {
    out.failures.push(
      `Live Steer leak: overlay marker inside built/public output ships live: ${fact.builtLeaks.join(", ")} — remove the overlay from the production artifact`,
    );
  }
  if (fact.unguarded.length) {
    out.failures.push(
      `unguarded Live Steer overlay at Ship: ${fact.unguarded.join(", ")} — overlay code must sit behind a dev-only guard (NODE_ENV !== 'production' / import.meta.env.DEV / apply:'serve') or be removed before Ship`,
    );
  }
  if (fact.journalUngitignored) {
    out.failures.push(
      "Live Steer journal .sads/steer.jsonl exists but .gitignore has no .sads/ entry — the queue would pollute git; add `.sads/` to .gitignore (steer serve does this automatically)",
    );
  }
  if (fact.guarded.length && !fact.builtLeaks.length && !fact.unguarded.length) {
    out.passes.push(`Live Steer overlay dev-guarded in source: ${fact.guarded.join(", ")}`);
  } else if (!fact.builtLeaks.length && !fact.unguarded.length && !fact.journalUngitignored) {
    out.notes.push("no Live Steer overlay marker found in source or built output");
  }
  return fact;
}

// ------------------------------------------- structured state mirror

/** Optional .sads/state.json machine mirror. BUILD-STATE.md remains
 * the human record; a mirror that disagrees FAILS (fix the mirror). */
function structuredState(project, phase, fields, out) {
  const mirrorPath = path.join(project, ".sads", "state.json");
  if (!isFile(mirrorPath)) return { present: false, checkCommands: [] };
  let parsed;
  try {
    parsed = JSON.parse(readText(mirrorPath));
  } catch (err) {
    out.failures.push(`.sads/state.json is not valid JSON: ${err.message}`);
    return { present: true, invalid: true, checkCommands: [] };
  }
  const fact = { present: true, path: mirrorPath, phase: parsed.phase || null,
    archetype: parsed.archetype || null, checkCommands: [] };
  if (parsed.phase && normalisePhase(String(parsed.phase)) !== phase) {
    out.failures.push(`.sads/state.json phase '${parsed.phase}' disagrees with BUILD-STATE phase '${phase}'`);
  }
  const arch = (fields.archetype || "").trim().toLowerCase();
  if (parsed.archetype && arch && String(parsed.archetype).toLowerCase() !== arch) {
    out.failures.push(`.sads/state.json archetype '${parsed.archetype}' disagrees with BUILD-STATE '${arch}'`);
  }
  if (Array.isArray(parsed.checkCommands)) {
    fact.checkCommands = parsed.checkCommands.filter((c) => typeof c === "string" && meaningful(c));
  }
  if (out.failures.length === 0 || fact.phase) {
    out.notes.push(".sads/state.json mirror present and consistent with BUILD-STATE");
  }
  return fact;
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

function runCheckCommands(commands, project, timeoutSec, allowCmds, out, trustProject) {
  const facts = [];
  for (const { command, source } of commands) {
    const verdict = commandAllowed(command, allowCmds);
    if (source !== "cli" && !trustProject && verdict.via !== "--allow-cmd") {
      facts.push({ command, source, exitCode: null, signal: null,
        timedOut: false, durationMs: 0, outputTail: "", blocked: true });
      out.failures.push(
        `check command not run (untrusted project): ${command} — state-sourced commands execute project code (e.g. npm lifecycle scripts) even when allowlisted. Operator: confirm this is your own project and re-run with --trust-project, authorise the exact command with --allow-cmd "${command}", or run it in a disposable sandbox`,
      );
      continue;
    }
    if (!verdict.ok) {
      facts.push({ command, source, exitCode: null, signal: null,
        timedOut: false, durationMs: 0, outputTail: "", blocked: true });
      out.failures.push(
        `check command blocked (not allowlisted, not run): ${command} — BUILD-STATE is untrusted input; allowlisted: npm/pnpm/yarn/bun test|build|lint|typecheck, pytest, cargo test, go test, make test. To authorise this exact command, the operator re-runs with --allow-cmd "${command}"`,
      );
      continue;
    }
    const started = Date.now();
    const scrubbedEnv = Object.fromEntries(
      Object.entries(process.env).filter(
        ([k]) => !/(KEY|TOKEN|SECRET|PASSWORD|PASSWD|AUTH|CREDENTIAL|PRIVATE)/i.test(k),
      ),
    );
    const result = spawnSync(command, {
      shell: true,
      cwd: project,
      env: scrubbedEnv,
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

// --------------------------------------------------------- subcommands

function subFail(message, jsonMode = false, code = 1) {
  if (jsonMode) console.log(JSON.stringify({ ok: false, error: message }, null, 2));
  else console.error(`FAIL: ${message}`);
  return code;
}

function parseSubArgs(argv, spec) {
  const opts = {
    project: ".",
    json: false,
    checkCmds: [],
    allowCmds: [],
    evidence: [],
    checkTimeoutSec: 600,
    trustProject: false,
    installHooks: false,
    ui: false,
    checkpoint: false,
    force: false,
  };
  for (let i = 0; i < argv.length; i++) {
    let flag = argv[i];
    let inline = null;
    const eq = flag.indexOf("=");
    if (flag.startsWith("--") && eq > 2) {
      inline = flag.slice(eq + 1);
      flag = flag.slice(0, eq);
    }
    if (flag === "-h" || flag === "--help") {
      console.log(HELP);
      process.exit(0);
    }
    if (!spec.flags.has(flag)) usageError(`unknown argument: ${argv[i]}`);
    const kind = spec.flags.get(flag);
    if (kind === "bool") {
      if (inline !== null) usageError(`${flag} takes no value`);
      if (flag === "--json") opts.json = true;
      else if (flag === "--install-hooks") opts.installHooks = true;
      else if (flag === "--ui") opts.ui = true;
      else if (flag === "--checkpoint") opts.checkpoint = true;
      else if (flag === "--trust-project") opts.trustProject = true;
      else if (flag === "--force") opts.force = true;
      continue;
    }
    const val = inline !== null ? inline : argv[++i];
    if (val === undefined) usageError(`${flag} requires a value`);
    if (kind === "repeat") {
      if (flag === "--check-cmd") opts.checkCmds.push(val);
      else if (flag === "--allow-cmd") opts.allowCmds.push(val.trim());
      else if (flag === "--evidence") opts.evidence.push(val);
    } else if (flag === "--check-timeout") {
      const n = Number(val);
      if (!Number.isFinite(n) || n <= 0) usageError(`invalid --check-timeout: ${val}`);
      opts.checkTimeoutSec = n;
    } else {
      const key = flag.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      opts[key] = val;
    }
  }
  return opts;
}

function sadsDir(project) {
  return path.join(project, ".sads");
}

function stateJsonPath(project) {
  return path.join(sadsDir(project), "state.json");
}

function readStateJson(project) {
  const p = stateJsonPath(project);
  if (!isFile(p)) {
    throw new Error(`missing ${p} — run 'sads-gate.mjs init --project <dir> --archetype <type>' first`);
  }
  const parsed = JSON.parse(readText(p));
  if (!parsed || typeof parsed !== "object" || !parsed.phase) {
    throw new Error(`invalid state file ${p}: missing phase`);
  }
  return parsed;
}

function writeStateJson(project, state) {
  state.updatedAt = new Date().toISOString();
  fs.mkdirSync(sadsDir(project), { recursive: true });
  fs.writeFileSync(stateJsonPath(project), JSON.stringify(state, null, 2) + "\n", "utf8");
}

function appendAudit(project, entry) {
  fs.mkdirSync(sadsDir(project), { recursive: true });
  const record = { ts: new Date().toISOString(), ...entry };
  fs.appendFileSync(
    path.join(sadsDir(project), "audit.jsonl"),
    JSON.stringify(record) + "\n",
    "utf8",
  );
}

function sha256File(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function normalizeRel(project, inputPath) {
  const trimmed = String(inputPath || "").trim();
  if (!trimmed) throw new Error("empty path");
  const trailingSlash = trimmed.endsWith("/") || trimmed.endsWith(path.sep);
  const resolved = path.isAbsolute(trimmed)
    ? path.resolve(trimmed)
    : path.resolve(project, trimmed);
  const rel = path.relative(project, resolved).split(path.sep).join("/");
  if (!rel || rel === "." || rel.startsWith("../") || rel === "..") {
    throw new Error(`path escapes project root: ${inputPath}`);
  }
  return trailingSlash && !rel.endsWith("/") ? rel + "/" : rel;
}

function ensureGitignoreSads(project) {
  const giPath = path.join(project, ".gitignore");
  const existing = isFile(giPath) ? readText(giPath) : "";
  const lines = existing.split(/\r?\n/).map((l) => l.trim());
  if (lines.some((l) => [".sads", ".sads/", "/.sads", "/.sads/"].includes(l))) {
    return false;
  }
  const prefix = existing && !existing.endsWith("\n") ? "\n" : "";
  fs.writeFileSync(giPath, existing + prefix + ".sads/\n", "utf8");
  return true;
}

function installHooksFile(project) {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const hookScript = path.join(scriptDir, "sads-hook.mjs");
  if (!isFile(hookScript)) {
    throw new Error(`sads-hook.mjs not found at ${hookScript}`);
  }
  const agentsDir = path.join(project, ".agents");
  const hooksPath = path.join(agentsDir, "hooks.json");
  let hooksObj = {};
  if (fs.existsSync(hooksPath)) {
    hooksObj = JSON.parse(readText(hooksPath));
    if (!hooksObj || typeof hooksObj !== "object" || Array.isArray(hooksObj)) {
      throw new Error(`.agents/hooks.json must be a JSON object`);
    }
  }
  hooksObj["sads-hard-rails"] = {
    PreToolUse: [
      {
        matcher:
          "write_file|edit_file|write_to_file|replace_file_content|multi_replace_file_content|create_file|delete_file|run_command|Write|Edit|MultiEdit|NotebookEdit|Bash",
        hooks: [
          {
            type: "command",
            command: `node "${hookScript}"`,
            timeout: 10,
          },
        ],
      },
    ],
  };
  fs.mkdirSync(agentsDir, { recursive: true });
  fs.writeFileSync(hooksPath, JSON.stringify(hooksObj, null, 2) + "\n", "utf8");
  return hooksPath;
}

function verifyContractIntegrity(project, state) {
  if (!state.contractRequired && !state.contract) return { ok: true };
  if (state.contractRequired && (!state.contract || !state.contract.sha256)) {
    return {
      ok: false,
      reason: `contract is required for archetype '${state.archetype}' but not locked — run 'sads-gate.mjs lock-contract --project .'`,
    };
  }
  if (state.contract && state.contract.sha256) {
    const abs = path.join(project, state.contract.file);
    if (!isFile(abs)) {
      return { ok: false, reason: `locked contract file missing on disk: ${state.contract.file}` };
    }
    const actual = sha256File(abs);
    if (actual !== state.contract.sha256) {
      return {
        ok: false,
        reason: `locked contract modified on disk (${state.contract.file}: expected ${state.contract.sha256.slice(0, 12)}, got ${actual.slice(0, 12)}) — enter Pivot or re-lock`,
      };
    }
  }
  return { ok: true };
}

function cmdInit(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--archetype", "val"],
      ["--install-hooks", "bool"],
      ["--force", "bool"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  if (!opts.archetype) {
    return subFail("--archetype is required (" + VALID_ARCHETYPES.join("|") + ")", opts.json, 2);
  }
  const archetype = opts.archetype.trim().toLowerCase();
  if (!VALID_ARCHETYPES.includes(archetype)) {
    return subFail(
      `invalid archetype '${opts.archetype}'; expected one of: ${VALID_ARCHETYPES.join(", ")}`,
      opts.json,
      2,
    );
  }
  if (isFile(stateJsonPath(project)) && !opts.force) {
    return subFail(
      `.sads/state.json already exists in ${project} (pass --force to reinitialize)`,
      opts.json,
    );
  }
  const contractRequired = !CONTRACT_FREE_ARCHETYPES.has(archetype);
  const state = {
    schemaVersion: 2,
    phase: "Interview",
    archetype,
    contractRequired,
    contract: null,
    previewApproved: false,
    previewFiles: [],
    activeChunk: null,
    completedChunks: [],
    strictOwnerApprove: false,
    updatedAt: new Date().toISOString(),
  };
  writeStateJson(project, state);
  const gitignoreAdded = ensureGitignoreSads(project);
  let hooksPath = null;
  if (opts.installHooks) hooksPath = installHooksFile(project);
  appendAudit(project, {
    action: "init",
    archetype,
    contractRequired,
    installHooks: Boolean(opts.installHooks),
  });
  if (opts.json) {
    console.log(JSON.stringify({ ok: true, state, gitignoreAdded, hooksPath }, null, 2));
  } else {
    console.log(`PASS: initialized SADS state (${archetype}, phase=Interview, contractRequired=${contractRequired})`);
    if (gitignoreAdded) console.log("PASS: added .sads/ to .gitignore");
    if (hooksPath) console.log(`PASS: installed PreToolUse hook -> ${hooksPath}`);
  }
  return 0;
}

function cmdInitHooks(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  const hooksPath = installHooksFile(project);
  if (fs.existsSync(sadsDir(project))) {
    appendAudit(project, { action: "init-hooks", hooksPath });
  }
  if (opts.json) console.log(JSON.stringify({ ok: true, hooksPath }, null, 2));
  else console.log(`PASS: installed PreToolUse hook -> ${hooksPath}`);
  return 0;
}

function cmdNext(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  let state;
  try {
    state = readStateJson(project);
  } catch (err) {
    return subFail(err.message, opts.json);
  }
  const phase = state.phase;
  const arch = state.archetype || "unknown";
  const cards = {
    Interview: {
      objective: "Capture product scope in docs/PROJECT.md (1 question at a time, defaults for unknowns).",
      allowlist: "docs/**, .gitignore",
      skills: "orchestrator-first-run, devils-advocate",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" advance --project . --to Roadmap`,
    },
    Roadmap: {
      objective: "Write ordered build chunks and Not-Doing list in docs/ROADMAP.md.",
      allowlist: "docs/**, .gitignore",
      skills: "chunked-build-workflow, information-architecture",
      nextCmd: state.contractRequired
        ? `node "<sads-skill-dir>/scripts/sads-gate.mjs" advance --project . --to ContractLock`
        : `node "<sads-skill-dir>/scripts/sads-gate.mjs" advance --project . --to Preview`,
    },
    ContractLock: {
      objective: "Write & owner-approve schema/RBAC/API/IPC/host/print contract in docs/CONTRACT.md, then lock hash.",
      allowlist: "docs/**, .gitignore",
      skills: "fullstack-data-auth-contracts, orchestrator-first-run",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" lock-contract --project . --file docs/CONTRACT.md`,
    },
    Preview: {
      objective: "Build /_preview living foundations + roadmap-scoped components + 1 composed slice; capture unobstructed full-page 1440/390 + state screenshots (no dev toolbar), pass Critic, and let owner inspect live URL before approve.",
      allowlist: "docs/**, *_preview* / *preview*, .gitignore",
      skills: "comp-before-build, design-tokens, container-discipline",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" approve --project . --scope Preview --owner-quote "<quote>"`,
    },
    Chunk: {
      objective: state.activeChunk
        ? `Finish chunk '${state.activeChunk.id}' (all states, checks, fresh evidence), then verify-chunk.`
        : "Start next micro-chunk with explicit --files allowlist.",
      allowlist: state.activeChunk
        ? `${state.activeChunk.files.join(", ")}, docs/BUILD-STATE.md, .sads/evidence/**`
        : "NONE until start-chunk",
      skills: "chunked-build-workflow, verification-gates",
      nextCmd: state.activeChunk
        ? `node "<sads-skill-dir>/scripts/sads-gate.mjs" verify-chunk --project . --trust-project`
        : `node "<sads-skill-dir>/scripts/sads-gate.mjs" start-chunk --project . --id chunk-N --files <p1,p2>`,
    },
    AwaitingApproval: {
      objective: "STOP coding. Present the 5-Line Director Card + click-test and wait for owner approval.",
      allowlist: "NONE — STOP (docs/BUILD-STATE.md only)",
      skills: "chunked-build-workflow",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" approve --project . --scope ${state.activeChunk ? state.activeChunk.id : "<chunk-id>"} --owner-quote "<quote>" --checkpoint`,
    },
    Gate: {
      objective: "Run full verification gate, security/a11y review, and confirm release readiness.",
      allowlist: "docs/**",
      skills: "verification-gates, red-team, accessibility-audit",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" advance --project . --to Ship`,
    },
    Ship: {
      objective: "Verify production guards (/_preview 404, no steer leaks), live deploy, and rollback.",
      allowlist: "docs/**",
      skills: "ship-safely, verification-gates",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project . --expect-phase Ship --trust-project`,
    },
    Pivot: {
      objective: "Re-baseline docs/PROJECT.md, contract, and roadmap with owner approval before resuming.",
      allowlist: state.contract ? `docs/**, ${state.contract.file}` : "docs/**",
      skills: "orchestrator-first-run, chunked-build-workflow",
      nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" advance --project . --to Roadmap`,
    },
  };
  const info = cards[phase] || {
    objective: "Inspect .sads/state.json and repair recorded phase.",
    allowlist: "NONE",
    skills: "orchestrator-first-run",
    nextCmd: `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project .`,
  };
  if (opts.json) {
    console.log(JSON.stringify({ ok: true, phase, archetype: arch, ...info }, null, 2));
  } else {
    console.log(`SADS Phase Card — ${phase} (${arch})`);
    console.log(`Objective: ${info.objective}`);
    console.log(`Editable files now: ${info.allowlist}`);
    console.log(`Read sub-skills (max 3): ${info.skills}`);
    console.log(`Contract locked: ${state.contract ? state.contract.file + " (" + state.contract.sha256.slice(0, 12) + ")" : state.contractRequired ? "NO (required)" : "n/a"}`);
    console.log(`Preview approved: ${Boolean(state.previewApproved)}`);
    console.log(`Next gate command: ${info.nextCmd}`);
  }
  return 0;
}

function cmdAdvance(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--to", "val"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  if (!opts.to) return subFail("--to <phase> is required", opts.json, 2);
  const target = normalisePhase(opts.to);
  if (!target) {
    return subFail(`invalid target phase '${opts.to}'`, opts.json, 2);
  }
  let state;
  try {
    state = readStateJson(project);
  } catch (err) {
    return subFail(err.message, opts.json);
  }
  const from = state.phase;
  if (from === target) {
    if (opts.json) console.log(JSON.stringify({ ok: true, phase: target, unchanged: true }, null, 2));
    else console.log(`PASS: already in phase ${target}`);
    return 0;
  }

  if (target !== "Pivot") {
    const allowedNext = {
      Interview: ["Roadmap"],
      Roadmap: state.contractRequired ? ["ContractLock"] : ["ContractLock", "Preview"],
      ContractLock: ["Preview"],
      Preview: ["Chunk"],
      Chunk: ["Gate"],
      AwaitingApproval: [],
      Gate: ["Ship", "Chunk"],
      Ship: [],
      Pivot: ["Roadmap", "ContractLock", "Preview", "Chunk"],
    };
    const legal = allowedNext[from] || [];
    if (!legal.includes(target)) {
      return subFail(
        `illegal phase transition ${from} -> ${target} (allowed from ${from}: ${legal.join(", ") || "none; approve or Pivot"})`,
        opts.json,
      );
    }
  }

  // Disk prerequisites
  const targetIdx = ["Interview", "Roadmap", "ContractLock", "Preview", "Chunk", "Gate", "Ship"].indexOf(target);
  if (targetIdx >= 1) {
    const projDoc = path.join(project, "docs", "PROJECT.md");
    if (!isFile(projDoc) || !readText(projDoc).trim()) {
      return subFail(`cannot advance to ${target}: docs/PROJECT.md is missing or empty`, opts.json);
    }
  }
  if (targetIdx >= 3) {
    const cCheck = verifyContractIntegrity(project, state);
    if (!cCheck.ok) return subFail(`cannot advance to ${target}: ${cCheck.reason}`, opts.json);
  }
  if (target === "Chunk") {
    const exemptPreview = new Set(["web-site", "cli-or-automation", "api-backend"]);
    let okPreview = Boolean(state.previewApproved);
    if (!okPreview && exemptPreview.has(state.archetype)) {
      const bs = path.join(project, "docs", "BUILD-STATE.md");
      if (isFile(bs)) {
        const fields = parseFields(readText(bs));
        const dec = approvalDecision(fields["owner approval"] || fields.approval, fields);
        if (dec.ok && meaningful(fields["preview evidence"])) okPreview = true;
      }
    }
    if (!okPreview) {
      return subFail(
        `cannot advance to Chunk: Preview is not approved (run 'sads-gate.mjs approve --project . --scope Preview --owner-quote "..."')`,
        opts.json,
      );
    }
  }
  if (target === "Gate" && state.activeChunk) {
    return subFail(
      `cannot advance to Gate: activeChunk '${state.activeChunk.id}' (${state.activeChunk.status}) is still open`,
      opts.json,
    );
  }

  state.phase = target;
  if (target === "Pivot") state.pivotedFrom = from;
  writeStateJson(project, state);
  appendAudit(project, { action: "advance", from, to: target });
  if (opts.json) console.log(JSON.stringify({ ok: true, from, to: target }, null, 2));
  else console.log(`PASS: advanced phase ${from} -> ${target}`);
  return 0;
}

function cmdLockContract(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--file", "val"],
      ["--by", "val"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  const relFile = opts.file || "docs/CONTRACT.md";
  const approvedBy = (opts.by || "owner").trim();
  let state;
  try {
    state = readStateJson(project);
  } catch (err) {
    return subFail(err.message, opts.json);
  }
  let norm;
  try {
    norm = normalizeRel(project, relFile);
  } catch (err) {
    return subFail(err.message, opts.json, 2);
  }
  const abs = path.join(project, norm);
  if (!isFile(abs) || !readText(abs).trim()) {
    return subFail(`contract file missing or empty: ${norm}`, opts.json);
  }
  const sha256 = sha256File(abs);
  state.contract = {
    file: norm,
    sha256,
    lockedAt: new Date().toISOString(),
    approvedBy,
  };
  if (state.phase === "Interview" || state.phase === "Roadmap") {
    state.phase = "ContractLock";
  }
  writeStateJson(project, state);
  appendAudit(project, { action: "lock-contract", file: norm, sha256, approvedBy });
  if (opts.json) console.log(JSON.stringify({ ok: true, contract: state.contract }, null, 2));
  else console.log(`PASS: locked contract ${norm} (sha256: ${sha256.slice(0, 12)}, by: ${approvedBy})`);
  return 0;
}

function cmdStartChunk(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--id", "val"],
      ["--files", "val"],
      ["--ui", "bool"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  if (!opts.id || !opts.id.trim()) return subFail("--id <chunk-id> is required", opts.json, 2);
  if (!opts.files || !opts.files.trim()) return subFail("--files <p1,p2,...> is required", opts.json, 2);
  let state;
  try {
    state = readStateJson(project);
  } catch (err) {
    return subFail(err.message, opts.json);
  }
  if (state.phase === "AwaitingApproval") {
    return subFail("cannot start chunk: current chunk is AwaitingApproval — owner must approve first", opts.json);
  }
  if (state.activeChunk) {
    return subFail(`cannot start chunk: activeChunk '${state.activeChunk.id}' (${state.activeChunk.status}) is still open`, opts.json);
  }
  if (["Interview", "Roadmap", "ContractLock"].includes(state.phase)) {
    return subFail(`cannot start chunk in phase '${state.phase}' — advance past ContractLock & Preview first`, opts.json);
  }
  const cCheck = verifyContractIntegrity(project, state);
  if (!cCheck.ok) return subFail(cCheck.reason, opts.json);
  if (!state.previewApproved && !["web-site", "cli-or-automation", "api-backend"].includes(state.archetype)) {
    return subFail("cannot start chunk: previewApproved is false", opts.json);
  }
  let files;
  try {
    files = opts.files
      .split(",")
      .map((f) => f.trim())
      .filter(Boolean)
      .map((f) => normalizeRel(project, f));
  } catch (err) {
    return subFail(err.message, opts.json, 2);
  }
  if (!files.length) return subFail("--files must list at least one file", opts.json, 2);

  state.activeChunk = {
    id: opts.id.trim(),
    files: [...new Set(files)],
    isUi: Boolean(opts.ui),
    startedAt: new Date().toISOString(),
    status: "in_progress",
  };
  state.phase = "Chunk";
  writeStateJson(project, state);
  appendAudit(project, { action: "start-chunk", chunk: state.activeChunk });
  if (opts.json) console.log(JSON.stringify({ ok: true, activeChunk: state.activeChunk }, null, 2));
  else console.log(`PASS: started chunk '${state.activeChunk.id}' (files: ${state.activeChunk.files.join(", ")})`);
  return 0;
}

function pathMatchesAllowlist(rel, allowlist) {
  for (const entry of allowlist) {
    if (entry.endsWith("/")) {
      if (rel.startsWith(entry)) return true;
    } else if (rel === entry) {
      return true;
    }
  }
  return false;
}

function cmdVerifyChunk(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--check-cmd", "repeat"],
      ["--allow-cmd", "repeat"],
      ["--evidence", "repeat"],
      ["--trust-project", "bool"],
      ["--check-timeout", "val"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  let state;
  try {
    state = readStateJson(project);
  } catch (err) {
    return subFail(err.message, opts.json);
  }
  if (!state.activeChunk) {
    return subFail("no activeChunk in .sads/state.json — run start-chunk first", opts.json);
  }
  const cCheck = verifyContractIntegrity(project, state);
  if (!cCheck.ok) return subFail(cCheck.reason, opts.json);

  let evidenceRels = [];
  try {
    evidenceRels = opts.evidence.map((e) => normalizeRel(project, e));
  } catch (err) {
    return subFail(err.message, opts.json, 2);
  }

  const out = { passes: [], warnings: [], notes: [], failures: [] };
  const dirtySourceRels = [];
  const inside = spawnSync("git", ["rev-parse", "--is-inside-work-tree"], {
    cwd: project,
    encoding: "utf8",
  });
  let headSha = null;
  if (inside.status === 0 && inside.stdout.trim() === "true") {
    const h = spawnSync("git", ["rev-parse", "HEAD"], { cwd: project, encoding: "utf8" });
    if (h.status === 0) headSha = h.stdout.trim();
    const st = spawnSync("git", ["status", "--porcelain=v1", "--untracked-files=all"], {
      cwd: project,
      encoding: "utf8",
    });
    if (st.status === 0) {
      const ignored = (rel) =>
        rel === "docs/BUILD-STATE.md" ||
        rel === ".sads" ||
        rel.startsWith(".sads/") ||
        rel === ".agents/hooks.json";
      const outOfScope = [];
      for (const line of st.stdout.split(/\r?\n/)) {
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
        const rel = file.split(path.sep).join("/");
        if (ignored(rel) || evidenceRels.includes(rel)) continue;
        dirtySourceRels.push(rel);
        if (!pathMatchesAllowlist(rel, state.activeChunk.files)) {
          outOfScope.push(rel);
        }
      }
      if (outOfScope.length) {
        out.failures.push(
          `out-of-scope file changes for chunk '${state.activeChunk.id}': ${outOfScope.join(", ")} (allowed: ${state.activeChunk.files.join(", ")})`,
        );
      } else {
        out.passes.push(`git file scope verified against chunk '${state.activeChunk.id}'`);
      }
    }
  }

  // Run declared check commands
  if (opts.checkCmds.length > 0) {
    const cmds = [...new Set(opts.checkCmds)].map((command) => ({ command, source: "cli" }));
    runCheckCommands(cmds, project, opts.checkTimeoutSec, opts.allowCmds, out, opts.trustProject);
  }

  // Fresh visual/evidence check
  if (state.activeChunk.isUi && evidenceRels.length === 0) {
    out.failures.push(
      `UI chunk '${state.activeChunk.id}' requires --evidence <screenshot-path>`,
    );
  }
  if (evidenceRels.length > 0) {
    const sourceCandidates = [...new Set([...state.activeChunk.files, ...dirtySourceRels])].filter(
      (r) => !evidenceRels.includes(r),
    );
    let newestSourceMtime = 0;
    let newestSourceFile = null;
    for (const rel of sourceCandidates) {
      const full = path.join(project, rel);
      try {
        const st = fs.statSync(full);
        if (st.isFile() && st.mtimeMs > newestSourceMtime) {
          newestSourceMtime = st.mtimeMs;
          newestSourceFile = rel;
        }
      } catch {
        // ignore deleted or prefix entries
      }
    }
    for (const evRel of evidenceRels) {
      const evFull = path.join(project, evRel);
      if (!isFile(evFull)) {
        out.failures.push(`evidence file missing on disk: ${evRel}`);
        continue;
      }
      const evMtime = fs.statSync(evFull).mtimeMs;
      if (newestSourceMtime > 0 && evMtime < newestSourceMtime) {
        out.failures.push(
          `stale evidence '${evRel}' (mtime ${new Date(evMtime).toISOString()}) is older than modified source '${newestSourceFile}' (${new Date(newestSourceMtime).toISOString()})`,
        );
      } else {
        out.passes.push(`fresh evidence verified: ${evRel}`);
      }
    }
  }

  if (out.failures.length > 0) {
    if (opts.json) {
      console.log(JSON.stringify({ ok: false, ...out }, null, 2));
    } else {
      for (const p of out.passes) console.log(`PASS: ${p}`);
      for (const f of out.failures) console.error(`FAIL: ${f}`);
    }
    return 1;
  }

  state.phase = "AwaitingApproval";
  state.activeChunk.status = "awaiting_approval";
  state.activeChunk.verifiedAt = new Date().toISOString();
  state.activeChunk.verifiedCommit = headSha;
  state.activeChunk.evidence = evidenceRels;
  writeStateJson(project, state);
  appendAudit(project, {
    action: "verify-chunk",
    chunkId: state.activeChunk.id,
    verifiedCommit: headSha,
    evidence: evidenceRels,
  });

  if (opts.json) {
    console.log(JSON.stringify({ ok: true, phase: state.phase, activeChunk: state.activeChunk, ...out }, null, 2));
  } else {
    for (const p of out.passes) console.log(`PASS: ${p}`);
    console.log(
      `PASS: chunk '${state.activeChunk.id}' verified -> phase is now AwaitingApproval. STOP editing and present the 5-Line Director Card.`,
    );
  }
  return 0;
}

function formatTagStamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}-` +
    `${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}`
  );
}

function cmdApprove(argv) {
  const opts = parseSubArgs(argv, {
    flags: new Map([
      ["--project", "val"],
      ["--scope", "val"],
      ["--owner-quote", "val"],
      ["--checkpoint", "bool"],
      ["--json", "bool"],
    ]),
  });
  const project = realpathOrResolve(expandHome(opts.project));
  if (!opts.scope || !opts.scope.trim()) return subFail("--scope <target> is required", opts.json, 2);
  if (!opts.ownerQuote || !opts.ownerQuote.trim()) {
    return subFail("--owner-quote \"<text>\" is required and must be non-empty", opts.json, 2);
  }
  const scope = opts.scope.trim();
  const ownerQuote = opts.ownerQuote.trim();
  let state;
  try {
    state = readStateJson(project);
  } catch (err) {
    return subFail(err.message, opts.json);
  }

  let approvedKind = null;
  if (scope.toLowerCase() === "preview") {
    state.previewApproved = true;
    approvedKind = "preview";
  } else if (state.activeChunk && state.activeChunk.id === scope) {
    if (state.activeChunk.status !== "awaiting_approval") {
      return subFail(
        `chunk '${scope}' is '${state.activeChunk.status}', not 'awaiting_approval' — run verify-chunk first`,
        opts.json,
      );
    }
    const doneChunk = {
      ...state.activeChunk,
      status: "approved",
      approvedAt: new Date().toISOString(),
      ownerQuote,
    };
    state.completedChunks = Array.isArray(state.completedChunks) ? state.completedChunks : [];
    state.completedChunks.push(doneChunk);
    state.activeChunk = null;
    state.phase = "Chunk";
    approvedKind = "chunk";
  } else if (["gate", "ship"].includes(scope.toLowerCase())) {
    approvedKind = scope.toLowerCase();
  } else {
    return subFail(
      `approval scope '${scope}' does not match Preview, Gate, Ship, or activeChunk '${state.activeChunk ? state.activeChunk.id : "none"}'`,
      opts.json,
    );
  }

  let checkpointTag = null;
  if (opts.checkpoint) {
    const inside = spawnSync("git", ["rev-parse", "--verify", "HEAD"], {
      cwd: project,
      encoding: "utf8",
    });
    if (inside.status === 0) {
      const safeScope = scope.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");
      let tag = `sads-checkpoint-${safeScope}-${formatTagStamp()}`;
      const exists = spawnSync("git", ["rev-parse", "--verify", `refs/tags/${tag}`], {
        cwd: project,
        encoding: "utf8",
      });
      if (exists.status === 0) {
        tag = `${tag}-${String(new Date().getUTCSeconds()).padStart(2, "0")}`;
      }
      const mk = spawnSync("git", ["tag", tag], { cwd: project, encoding: "utf8" });
      if (mk.status !== 0) {
        return subFail(`failed to create checkpoint tag '${tag}': ${tail(mk.stderr)}`, opts.json);
      }
      checkpointTag = tag;
    }
  }

  writeStateJson(project, state);
  appendAudit(project, {
    action: "approve",
    scope,
    kind: approvedKind,
    ownerQuote,
    checkpointTag,
  });
  if (opts.json) {
    console.log(JSON.stringify({ ok: true, scope, kind: approvedKind, phase: state.phase, checkpointTag }, null, 2));
  } else {
    console.log(`PASS: recorded owner approval for '${scope}' (phase=${state.phase})`);
    if (checkpointTag) console.log(`PASS: created git checkpoint tag ${checkpointTag}`);
  }
  return 0;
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
    structuredState: null,
    previewGuard: null,
    steerGuard: null,
    evidence: null,
    gateRun: { timestamp: new Date().toISOString(), headSha: null },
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

    if (phase === "Preview") {
      previewEvidenceCheck(fields, phase, out, project);
      const ownerDecision = approvalDecision(
        fields["owner approval"] || fields.approval,
        fields,
      );
      if (ownerDecision.ok) {
        out.passes.push("preview approval recorded (strict)");
      } else {
        out.failures.push(
          "Preview phase requires strict owner approval ('Owner approval: approved'; not approved/corrections/pending FAIL)",
        );
      }
    }
    if (phase === "Gate" || phase === "Ship") {
      previewEvidenceCheck(fields, phase, out, project);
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
      const decision = approvalDecision(
        fields["owner approval"] || fields.approval,
        fields,
      );
      if (decision.ok) {
        out.passes.push(`owner gate decision recorded (${decision.kind})`);
      } else {
        out.failures.push(
          `Gate approval invalid: ${decision.reason}. Only 'Owner approval: approved' passes; corrections/pending/rejected/not approved FAIL; waived needs Waiver scope/risk/approver`,
        );
      }
    }

    if (phase === "Ship") {
      const decision = approvalDecision(
        fields.decision || fields["owner approval"] || fields.approval,
        fields,
      );
      const required = [
        ["approval id", "Approval id"],
        ["approved by", "Approved by"],
        ["approval scope", "Approval scope"],
        ["approved commit", "Approved commit"],
        ["approved at", "Approved at"],
        ["decision", "Decision"],
        ["risk acknowledged", "Risk acknowledged"],
      ];
      const missingFields = required
        .filter(([key]) => !meaningful(fields[key]))
        .map(([, label]) => label);
      if (missingFields.length) {
        out.failures.push(
          `Ship requires structured approval record; missing: ${missingFields.join(", ")}`,
        );
      }
      if (!decision.ok) {
        out.failures.push(
          `Ship approval invalid: ${decision.reason}. Builder never self-approves; only a structured owner 'Decision: approved' record passes`,
        );
      } else if (!missingFields.length) {
        out.passes.push(`ship approval record present (${decision.kind}, by ${fields["approved by"]})`);
      }
      if (meaningful(fields["approved at"]) &&
          Number.isNaN(Date.parse(fields["approved at"]))) {
        out.failures.push(`Ship 'Approved at:' is not a parseable date/time: ${fields["approved at"]}`);
      }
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
      facts.gateRun.headSha = facts.git.head || null;
      facts.lockfiles = lockfileFacts(project, packageJson, out);
      facts.structuredState = structuredState(project, phase, fields, out);
      if (phase === "Ship") {
        facts.previewGuard = previewGuardCheck(project, out);
        facts.steerGuard = steerLeakCheck(project, out);
      }

      // Evidence commit binding: evidence produced on another commit
      // is stale for this HEAD (replay protection).
      const evidenceCommitRaw =
        fields["evidence commit"] ||
        ((fields.evidence || "").match(/\bcommit[: ]+([0-9a-f]{7,40})\b/i) || [])[1] ||
        "";
      const evidenceCommit = evidenceCommitRaw.trim().toLowerCase();
      facts.evidence = {
        commit: evidenceCommit || null,
        headSha: facts.git.head || null,
        recordedAt: facts.gateRun.timestamp,
      };
      if (!evidenceCommit) {
        out.failures.push(
          "Gate/Ship requires 'Evidence commit: <HEAD sha the checks/evidence were run on>' (evidence is commit-bound; unbound evidence can be replayed)",
        );
      } else if (!/^[0-9a-f]{7,40}$/.test(evidenceCommit)) {
        out.failures.push(
          `evidence commit '${evidenceCommit}' is not a 7-40 char hex SHA prefix — short/ambiguous prefixes do not bind evidence`,
        );
      } else if (facts.git.head) {
        if (facts.git.head.toLowerCase().startsWith(evidenceCommit)) {
          out.passes.push(
            `evidence bound to HEAD ${facts.git.headShort} at ${facts.gateRun.timestamp}`,
          );
        } else {
          out.failures.push(
            `stale evidence: evidence commit ${evidenceCommit} != HEAD ${facts.git.headShort}; re-run checks on current HEAD and update 'Evidence commit:'`,
          );
        }
      } else if (phase === "Ship") {
        out.failures.push("cannot bind evidence: no git HEAD at Ship");
      } else {
        out.warnings.push("cannot bind evidence to HEAD: no git HEAD yet");
      }

      // Ship approval must approve the commit that ships.
      if (phase === "Ship" && meaningful(fields["approved commit"]) && facts.git.head) {
        const approvedCommit = fields["approved commit"].trim().toLowerCase();
        if (!/^[0-9a-f]{40}$/.test(approvedCommit)) {
          out.failures.push(
            `approved commit '${approvedCommit}' is not a full 40-char SHA — Ship approval must bind to the exact commit`,
          );
        } else if (facts.git.head.toLowerCase() === approvedCommit) {
          out.passes.push(`approved commit matches HEAD ${facts.git.headShort}`);
        } else {
          out.failures.push(
            `approved commit ${approvedCommit} != HEAD ${facts.git.headShort}; owner approved a different commit — re-approval required`,
          );
        }
      }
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
      const mirrorCmds =
        facts.structuredState && facts.structuredState.checkCommands
          ? facts.structuredState.checkCommands
          : [];
      for (const command of mirrorCmds) {
        if (!seen.has(command)) {
          seen.add(command);
          commands.push({ command, source: "state-json" });
        }
      }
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
        args.allowCmds,
        out,
        args.trustProject,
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

function dispatch() {
  const first = process.argv[2];
  if (first && SUBCOMMANDS.has(first)) {
    const rest = process.argv.slice(3);
    switch (first) {
      case "init":
        return cmdInit(rest);
      case "init-hooks":
        return cmdInitHooks(rest);
      case "next":
        return cmdNext(rest);
      case "advance":
        return cmdAdvance(rest);
      case "lock-contract":
        return cmdLockContract(rest);
      case "start-chunk":
        return cmdStartChunk(rest);
      case "verify-chunk":
        return cmdVerifyChunk(rest);
      case "approve":
        return cmdApprove(rest);
    }
  }
  return main();
}

process.exit(dispatch());
