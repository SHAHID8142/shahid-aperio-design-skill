#!/usr/bin/env node
/**
 * Fail-closed Antigravity (and Claude Code) PreToolUse hook for SADS hard rails.
 *
 * Reads the Antigravity PreToolUse JSON payload on stdin and emits strictly
 * {"decision":"allow"} or {"decision":"deny","reason":"..."} on stdout (exit 0).
 *
 * Zero dependencies. No-op (allow) outside SADS-initialized projects (no .sads/).
 * Fails CLOSED (deny) whenever .sads/ exists and state is corrupt or an internal
 * error occurs, so Antigravity never fails open on a broken/tampered SADS gate.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const WRITE_TOOLS = new Set([
  "write_file",
  "edit_file",
  "write_to_file",
  "replace_file_content",
  "multi_replace_file_content",
  "create_file",
  "delete_file",
  "write",
  "edit",
  "multiedit",
  "notebookedit",
]);

const SHELL_TOOLS = new Set([
  "run_command",
  "bash",
  "shell",
  "execute_command",
  "terminal",
]);

function emit(decision, reason) {
  const out = reason ? { decision, reason } : { decision };
  process.stdout.write(JSON.stringify(out) + "\n");
  process.exit(0);
}

function allow() {
  emit("allow");
}

function deny(reason) {
  emit("deny", reason);
}

function safeRealpath(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    const parent = path.dirname(p);
    if (parent && parent !== p) {
      try {
        return path.join(fs.realpathSync(parent), path.basename(p));
      } catch {
        return path.resolve(p);
      }
    }
    return path.resolve(p);
  }
}

function findProjectRoot(startPath) {
  if (!startPath) return null;
  let dir = safeRealpath(startPath);
  try {
    if (fs.existsSync(dir) && fs.statSync(dir).isFile()) dir = path.dirname(dir);
  } catch {
    dir = path.dirname(dir);
  }
  while (true) {
    if (fs.existsSync(path.join(dir, ".sads"))) return dir;
    const parent = path.dirname(dir);
    if (!parent || parent === dir) return null;
    dir = parent;
  }
}

function extractTargetPath(args) {
  if (!args || typeof args !== "object") return null;
  for (const key of [
    "Path",
    "path",
    "TargetFile",
    "target_file",
    "file_path",
    "filePath",
    "FilePath",
    "filename",
  ]) {
    if (typeof args[key] === "string" && args[key].trim()) {
      return args[key].trim();
    }
  }
  return null;
}

function extractCommand(args) {
  if (!args || typeof args !== "object") return "";
  for (const key of ["CommandLine", "command", "cmd", "Command"]) {
    if (typeof args[key] === "string") return args[key];
  }
  return "";
}

function sha256File(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function normalizeAllowEntry(entry) {
  return String(entry || "")
    .replace(/\\/g, "/")
    .replace(/^\.\//, "");
}

function matchesAllowlist(rel, allowlist) {
  for (const raw of allowlist || []) {
    const entry = normalizeAllowEntry(raw);
    if (!entry) continue;
    if (entry.endsWith("/")) {
      if (rel.startsWith(entry)) return true;
    } else if (rel === entry) {
      return true;
    }
  }
  return false;
}

function isPreviewPath(rel, previewFiles) {
  if (matchesAllowlist(rel, previewFiles || [])) return true;
  if (rel.startsWith("docs/")) return true;
  if (/(^|\/)_?preview(\/|\.|$)/i.test(rel)) return true;
  if (/(^|\/)[^/]*preview[^/]*$/i.test(rel)) return true;
  return false;
}

function isAntiTamperPath(rel) {
  return (
    rel === ".sads/state.json" ||
    rel === ".sads/audit.jsonl" ||
    rel.startsWith(".sads/state") ||
    rel === ".agents/hooks.json" ||
    rel === ".git/hooks" ||
    rel.startsWith(".git/hooks/")
  );
}

function checkShellCommand(cmd, state) {
  if (!cmd.trim()) return null;

  // Block git commit --no-verify / -n
  if (/(?:^|[;&|\s])git\s+(?:-[^\s]+\s+)*commit\b[^;&|\n]*(?:--no-verify(?:\s|$)|\s-[a-zA-Z]*n[a-zA-Z]*(?:\s|$))/.test(cmd)) {
    return "Blocked by SADS hard rail: `git commit --no-verify` / `-n` is forbidden.";
  }

  // Block shell attempts to directly mutate/delete protected SADS/hook files
  const protectedRe = /(?:\.sads\/state\.json|\.sads\/audit\.jsonl|\.agents\/hooks\.json|\.git\/hooks(?:\/|\s|$))/;
  const mutatorRe = /(?:>{1,2}|<<|\btee\b|\bsed\s+-i|\brm\b|\bmv\b|\bcp\b|\btruncate\b|\btouch\b|\bchmod\b|\bchown\b|\bln\b|\bdd\b|\bpython3?\b|\bnode\s+-e\b|\bperl\b|\bruby\b|\bcat\s+<<)/;
  if (protectedRe.test(cmd) && mutatorRe.test(cmd)) {
    return "Blocked by SADS hard rail: direct shell modification of .sads/state.json, .sads/audit.jsonl, .agents/hooks.json, or .git/hooks/ is forbidden.";
  }

  // Optional strict owner approval lock against agent self-running approve
  if (state.strictOwnerApprove === true && /\bsads-gate\.mjs\b[^;&|\n]*\bapprove\b/.test(cmd)) {
    return "Blocked by SADS hard rail: strictOwnerApprove is active; owner must run `sads-gate.mjs approve` directly.";
  }

  return null;
}

function main() {
  let raw = "";
  try {
    raw = fs.readFileSync(0, "utf8");
  } catch (err) {
    if (findProjectRoot(process.cwd())) {
      deny(`SADS hook fail-closed: unable to read stdin (${err.message})`);
    }
    allow();
  }

  let payload;
  try {
    payload = raw.trim() ? JSON.parse(raw) : {};
  } catch (err) {
    if (findProjectRoot(process.cwd())) {
      deny(`SADS hook fail-closed: invalid hook JSON payload (${err.message})`);
    }
    allow();
  }

  const toolNameRaw = payload?.toolCall?.name || "";
  const toolName = String(toolNameRaw).toLowerCase();
  const args = payload?.toolCall?.args || {};
  const cwd = payload?.cwd || (Array.isArray(payload?.workspacePaths) ? payload.workspacePaths[0] : "") || process.cwd();

  const isWrite = WRITE_TOOLS.has(toolName);
  const isShell = SHELL_TOOLS.has(toolName);
  if (!isWrite && !isShell) allow();

  const targetRaw = isWrite ? extractTargetPath(args) : null;
  const targetAbs = targetRaw ? safeRealpath(path.isAbsolute(targetRaw) ? targetRaw : path.resolve(cwd, targetRaw)) : null;

  const projectRoot =
    findProjectRoot(targetAbs) ||
    findProjectRoot(cwd) ||
    (Array.isArray(payload?.workspacePaths) ? payload.workspacePaths.map(findProjectRoot).find(Boolean) : null);

  if (!projectRoot) allow();

  // From here on, .sads/ exists: any corruption or error MUST fail closed.
  const statePath = path.join(projectRoot, ".sads", "state.json");
  let state;
  try {
    if (!fs.existsSync(statePath)) {
      deny("SADS hook fail-closed: .sads/ directory exists but .sads/state.json is missing.");
    }
    state = JSON.parse(fs.readFileSync(statePath, "utf8"));
    if (!state || typeof state !== "object" || !state.phase) {
      deny("SADS hook fail-closed: .sads/state.json is missing required 'phase' field.");
    }
  } catch (err) {
    deny(`SADS hook fail-closed: corrupt .sads/state.json (${err.message}).`);
  }

  if (isShell) {
    const cmd = extractCommand(args);
    const violation = checkShellCommand(cmd, state);
    if (violation) deny(violation);
    allow();
  }

  if (!targetAbs) {
    deny("SADS hook fail-closed: write tool call missing target file path.");
  }

  const rel = path.relative(projectRoot, targetAbs).split(path.sep).join("/");
  // Writes outside the SADS project root (e.g. harness artifacts) are outside repo scope.
  if (rel.startsWith("../") || rel === ".." || path.isAbsolute(rel)) {
    allow();
  }

  // 1. Anti-tamper (always)
  if (isAntiTamperPath(rel)) {
    deny(`Blocked by SADS hard rail: direct modification of '${rel}' is forbidden. Use sads-gate.mjs.`);
  }

  const phase = String(state.phase);

  // 2. Contract hash lock (whenever locked and not in Pivot)
  if (state.contract && state.contract.sha256 && phase !== "Pivot") {
    const contractRel = normalizeAllowEntry(state.contract.file);
    if (rel === contractRel) {
      deny(
        `Blocked by SADS hard rail: contract '${contractRel}' is hash-locked (sha256: ${state.contract.sha256.slice(0, 12)}). Enter Pivot via 'sads-gate.mjs advance --to Pivot' to amend it.`,
      );
    }
    const contractAbs = path.join(projectRoot, contractRel);
    if (!fs.existsSync(contractAbs)) {
      deny(`Blocked by SADS hard rail: locked contract file '${contractRel}' is missing on disk.`);
    }
    const liveSha = sha256File(contractAbs);
    if (liveSha !== state.contract.sha256) {
      deny(
        `Blocked by SADS hard rail: contract '${contractRel}' hash mismatch on disk (expected ${state.contract.sha256.slice(0, 12)}, got ${liveSha.slice(0, 12)}). Re-lock or enter Pivot.`,
      );
    }
  }

  // 3. Phase gates
  if (phase === "Interview" || phase === "Roadmap" || phase === "ContractLock") {
    if (rel.startsWith("docs/") || rel === ".gitignore") allow();
    deny(
      `Blocked by SADS hard rail (phase=${phase}): source edits like '${rel}' are blocked before Preview/Chunk. Allowed: docs/**, .gitignore. Run 'sads-gate.mjs next --project .'`,
    );
  }

  if (phase === "Preview") {
    if (isPreviewPath(rel, state.previewFiles) || rel === ".gitignore") allow();
    deny(
      `Blocked by SADS hard rail (phase=Preview): '${rel}' is not a docs/** or preview file. Build the preview and get owner approval first.`,
    );
  }

  if (phase === "AwaitingApproval") {
    if (rel === "docs/BUILD-STATE.md") allow();
    deny(
      "Chunk is awaiting owner approval. Stop editing and present the 5-Line Director Card.",
    );
  }

  if (phase === "Chunk") {
    const chunk = state.activeChunk;
    if (!chunk || chunk.status !== "in_progress") {
      deny(
        "Blocked by SADS hard rail (phase=Chunk): no in-progress activeChunk. Run 'sads-gate.mjs start-chunk --project . --id <id> --files <p1,p2>' first.",
      );
    }
    if (
      rel === "docs/BUILD-STATE.md" ||
      rel.startsWith(".sads/evidence/") ||
      matchesAllowlist(rel, chunk.files)
    ) {
      allow();
    }
    deny(
      `Blocked by SADS hard rail (chunk='${chunk.id}'): '${rel}' is outside chunk file allowlist (${(chunk.files || []).join(", ")}, docs/BUILD-STATE.md, .sads/evidence/**).`,
    );
  }

  if (phase === "Pivot") {
    const contractRel = state.contract?.file ? normalizeAllowEntry(state.contract.file) : null;
    if (rel.startsWith("docs/") || (contractRel && rel === contractRel)) allow();
    deny(
      `Blocked by SADS hard rail (phase=Pivot): update docs/** or contract first, then advance/re-lock before editing '${rel}'.`,
    );
  }

  if (phase === "Gate" || phase === "Ship") {
    if (rel.startsWith("docs/")) allow();
    deny(
      `Blocked by SADS hard rail (phase=${phase}): code edits are locked at ${phase}; only docs/** updates are allowed.`,
    );
  }

  deny(`SADS hook fail-closed: unknown phase '${phase}'.`);
}

try {
  main();
} catch (err) {
  // Final safety net: fail closed if .sads exists anywhere in cwd, else allow.
  try {
    if (findProjectRoot(process.cwd())) {
      deny(`SADS hook fail-closed (unexpected error): ${err && err.message ? err.message : String(err)}`);
    }
  } catch {
    deny("SADS hook fail-closed (unexpected error).");
  }
  allow();
}
