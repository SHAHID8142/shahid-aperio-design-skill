#!/usr/bin/env node
// sads-feedback.mjs — deterministic gate for automated SADS agent feedback.
//
// Why this exists: LLM "sanitisation" is not a security boundary. An agent
// that finds a SADS rule conflict/stale/gap must NEVER file a GitHub issue
// with raw `gh` or a web form. It writes a draft JSON with allowlisted
// fields only and runs this script; the script validates schema, blocks
// secret/PII/path/URL shapes with regex, fingerprints for dedupe, enforces
// max 1 filing per session, and fails closed to a local queue OUTSIDE any
// project (~/.sads/feedback-queue.jsonl) on any doubt.
//
// Usage:
//   node sads-feedback.mjs validate --file draft.json
//   node sads-feedback.mjs queue    --file draft.json
//   node sads-feedback.mjs file     --file draft.json [--dry-run]
//                                   [--session-id <generic-id>]
// Exit codes: 0 ok (validated/queued/filed/duplicate), 2 validation blocked,
// 3 queued instead of filed (no access / cap / identity mismatch).
// Env: SADS_FEEDBACK_QUEUE (queue path override, tests),
//      SADS_FEEDBACK_EXPECTED_LOGIN (if set, gh login must match to file),
//      SADS_SESSION_ID (rate-limit session key).

import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const REPO = "SHAHID8142/shahid-aperio-design-skill";
const LABEL = "source:agent-feedback";
const TYPES = new Set([
  "missing-skill", "missing-rule", "conflicting-rules", "stale-fact", "hook-or-script-bug",
  "conflict", "stale", "gap",
]);
// Allowlist: any other field is rejected, not stripped. Stripping silently
// would let an agent believe a leaked field was filed; rejection forces a
// clean redraft.
const FIELDS = {
  catalog_searched: { required: true, type: "boolean", mustBeTrue: true },
  reusable_gap: { required: true, type: "boolean", mustBeTrue: true },
  skill: { required: true, max: 64, pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  type: { required: true, max: 32 },
  summary: { required: true, max: 120 },
  rule: { required: true, max: 500 },
  evidence_url: { required: true, max: 300 },
  evidence_date: { required: true, max: 10, pattern: /^\d{4}-\d{2}-\d{2}$/ },
  impact: { required: true, max: 500 },
  suggested_fix: { required: true, max: 500 },
  stack: { required: false, max: 80 },
  sads_version: { required: false, max: 32, pattern: /^[0-9A-Za-z.+-]+$/ },
};

// Blocked shapes, checked in every string field. evidence_url is the only
// field allowed to contain a URL, and it gets its own stricter checks.
const BLOCKED = [
  ["email address", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/],
  ["github token", /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,})\b/],
  ["api key shape", /\b(?:sk-[A-Za-z0-9_-]{16,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,})\b/],
  ["bearer token", /\bbearer\s+[A-Za-z0-9._-]{12,}/i],
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["secret assignment", /\b(?:password|passwd|secret|token|api[_-]?key|auth)\s*[:=]\s*\S+/i],
  ["env assignment", /\b[A-Z][A-Z0-9_]{2,}=\S+/],
  ["unix home path", /(?:^|[\s"'(])\/(?:home|Users|root|var|etc|tmp|opt)\//],
  ["windows path", /\b[A-Za-z]:\\[^\s]+/],
  ["relative file path", /(?:^|[\s"'(])(?:\.{1,2}\/)?[\w.-]+\/[\w./-]+\.[A-Za-z0-9]{1,8}\b/],
  ["url in text field", /https?:\/\/|www\./i],
  ["ip address", /\b(?:\d{1,3}\.){3}\d{1,3}\b/],
  ["internal host", /\b(?:localhost|[\w-]+\.(?:local|internal|lan|corp|intranet))\b/i],
  ["mention", /(?:^|\s)@[A-Za-z0-9][A-Za-z0-9-]{1,38}\b/],
  ["code fence or backtick", /`/],
  ["long opaque blob", /\b[A-Za-z0-9+/=_-]{40,}\b/],
  ["phone-like number", /(?:\+?\d[\s-]?){10,}\d/],
];

function fail(code, msg) {
  console.error(`sads-feedback: ${msg}`);
  process.exit(code);
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") args.dryRun = true;
    else if (a.startsWith("--")) args[a.slice(2)] = argv[++i];
    else args._.push(a);
  }
  return args;
}

function validate(draft) {
  const errors = [];
  if (draft === null || typeof draft !== "object" || Array.isArray(draft)) {
    return ["draft must be a JSON object"];
  }
  for (const key of Object.keys(draft)) {
    if (!(key in FIELDS)) errors.push(`field not allowed: ${key}`);
  }
  for (const [key, spec] of Object.entries(FIELDS)) {
    const v = draft[key];
    if (spec.type === "boolean") {
      if (v !== true && v !== false) {
        errors.push(`missing or non-boolean required pre-check: ${key}`);
      } else if (spec.mustBeTrue && v !== true) {
        errors.push(`${key} must be true before filing`);
      }
      continue;
    }
    if (v === undefined || v === null || v === "") {
      if (spec.required) errors.push(`missing required field: ${key}`);
      continue;
    }
    if (typeof v !== "string") { errors.push(`${key} must be a string`); continue; }
    if (v.length > spec.max) errors.push(`${key} exceeds ${spec.max} chars`);
    if (/[\r\n]/.test(v) && key !== "rule" && key !== "impact" && key !== "suggested_fix") {
      errors.push(`${key} must be single-line`);
    }
    if (spec.pattern && !spec.pattern.test(v)) errors.push(`${key} has invalid format`);
    for (const [label, re] of BLOCKED) {
      if (key === "evidence_url" && label === "url in text field") continue;
      if (re.test(v)) errors.push(`${key} contains blocked shape: ${label}`);
    }
  }
  if (draft.type && !TYPES.has(draft.type)) {
    errors.push(`type must be one of ${[...TYPES].join("|")}`);
  }
  if (typeof draft.evidence_url === "string" && draft.evidence_url) {
    let u;
    try { u = new URL(draft.evidence_url); } catch { errors.push("evidence_url is not a valid URL"); }
    if (u) {
      if (u.protocol !== "https:") errors.push("evidence_url must be https");
      if (u.username || u.password) errors.push("evidence_url must not carry credentials");
      if (/^(?:localhost|127\.|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(u.hostname) ||
          /\.(?:local|internal|lan|corp)$/.test(u.hostname)) {
        errors.push("evidence_url host looks internal");
      }
      for (const p of u.searchParams.keys()) {
        if (/token|key|secret|auth|signature|sig|password/i.test(p)) {
          errors.push(`evidence_url query param looks sensitive: ${p}`);
        }
      }
    }
  }
  if (typeof draft.evidence_date === "string" && draft.evidence_date) {
    const d = new Date(`${draft.evidence_date}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d > new Date()) {
      errors.push("evidence_date must be a real past/today date");
    }
  }
  return errors;
}

function fingerprint(draft) {
  const norm = draft.summary.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return createHash("sha256")
    .update(`${draft.skill}|${draft.type}|${norm}`)
    .digest("hex").slice(0, 12);
}

function title(draft) {
  return `[agent-feedback][${draft.type}] ${draft.skill}: ${draft.summary}`;
}

function body(draft, fp) {
  return [
    `<!-- sads-feedback-fingerprint: ${fp} -->`,
    "",
    `- **Skill:** \`${draft.skill}\``,
    `- **Type:** ${draft.type}`,
    `- **Pre-check:** catalog.md searched (${draft.catalog_searched}), reusable SADS gap (${draft.reusable_gap})`,
    draft.sads_version ? `- **SADS version:** ${draft.sads_version}` : null,
    draft.stack ? `- **Stack (generic):** ${draft.stack}` : null,
    "",
    `**Rule (paraphrased):** ${draft.rule}`,
    "",
    `**Evidence:** ${draft.evidence_url} (accessed ${draft.evidence_date})`,
    "",
    `**Impact:** ${draft.impact}`,
    "",
    `**Suggested fix:** ${draft.suggested_fix}`,
    "",
    "---",
    "Filed automatically by the SADS agent-feedback protocol through",
    "`sads-feedback.mjs` (schema allowlist + secret/PII/path blocking,",
    "fail-closed). No personal, client, or project data by construction;",
    "maintainer verifies before acting.",
  ].filter((l) => l !== null).join("\n");
}

function queuePath() {
  return process.env.SADS_FEEDBACK_QUEUE ||
    path.join(os.homedir(), ".sads", "feedback-queue.jsonl");
}

function queue(draft, fp, reason) {
  const qp = queuePath();
  fs.mkdirSync(path.dirname(qp), { recursive: true, mode: 0o700 });
  if (fs.existsSync(qp)) {
    const existing = fs.readFileSync(qp, "utf8");
    if (existing.includes(`"fingerprint":"${fp}"`)) {
      console.log(`duplicate in local queue (fingerprint ${fp}); not appended again`);
      return qp;
    }
  }
  const record = {
    fingerprint: fp, status: "queued", reason,
    queued_at: new Date().toISOString(), draft,
  };
  fs.appendFileSync(qp, `${JSON.stringify(record)}\n`, { mode: 0o600 });
  console.log(`queued locally: ${qp} (fingerprint ${fp}, reason: ${reason})`);
  return qp;
}

function gh(args, input) {
  return spawnSync("gh", args, { encoding: "utf8", input, timeout: 30000 });
}

function statePath() {
  return path.join(path.dirname(queuePath()), "feedback-state.json");
}

function alreadyFiledThisSession(sessionId) {
  try {
    const s = JSON.parse(fs.readFileSync(statePath(), "utf8"));
    return Array.isArray(s.filed_sessions) && s.filed_sessions.includes(sessionId);
  } catch { return false; }
}

function recordFiled(sessionId) {
  const sp = statePath();
  let s = { filed_sessions: [] };
  try { s = JSON.parse(fs.readFileSync(sp, "utf8")); } catch { /* fresh */ }
  s.filed_sessions = [...(s.filed_sessions || []), sessionId].slice(-50);
  fs.mkdirSync(path.dirname(sp), { recursive: true, mode: 0o700 });
  fs.writeFileSync(sp, JSON.stringify(s), { mode: 0o600 });
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];
if (!["validate", "queue", "file"].includes(cmd) || !args.file) {
  fail(2, "usage: sads-feedback.mjs <validate|queue|file> --file draft.json [--dry-run] [--session-id id]");
}
let draft;
try { draft = JSON.parse(fs.readFileSync(args.file, "utf8")); }
catch (e) { fail(2, `cannot read draft JSON: ${e.message}`); }

const errors = validate(draft);
if (errors.length) {
  for (const e of errors) console.error(`  blocked: ${e}`);
  fail(2, "validation failed — nothing filed, nothing queued; redraft generically");
}
const fp = fingerprint(draft);

if (cmd === "validate") {
  console.log(`valid. fingerprint ${fp}`);
  console.log(`title: ${title(draft)}`);
  process.exit(0);
}
if (cmd === "queue") {
  queue(draft, fp, "explicit queue");
  process.exit(0);
}

// file
if (args.dryRun) {
  console.log(`dry-run, would file to ${REPO} (label: ${LABEL}):`);
  console.log(`title: ${title(draft)}\n\n${body(draft, fp)}`);
  process.exit(0);
}
const sessionId = args["session-id"] || process.env.SADS_SESSION_ID ||
  `day-${new Date().toISOString().slice(0, 10)}`;
if (alreadyFiledThisSession(sessionId)) {
  queue(draft, fp, "rate limit: 1 filing per session already used");
  process.exit(3);
}
const who = gh(["api", "user", "--jq", ".login"]);
if (who.status !== 0 || !who.stdout.trim()) {
  queue(draft, fp, "no authenticated gh access");
  process.exit(3);
}
const login = who.stdout.trim();
const expected = process.env.SADS_FEEDBACK_EXPECTED_LOGIN;
if (expected && login !== expected) {
  queue(draft, fp, `gh identity ${login} != expected; refusing to file from wrong account`);
  process.exit(3);
}
// Dedupe: open AND closed issues carrying this fingerprint.
const search = gh(["api", "-X", "GET", "search/issues",
  "-f", `q=repo:${REPO} ${fp}`, "--jq", ".items[0].html_url // empty"]);
if (search.status !== 0) {
  queue(draft, fp, "dedupe search failed; fail closed");
  process.exit(3);
}
const dup = search.stdout.trim();
if (dup) {
  console.log(`duplicate of existing issue: ${dup} (fingerprint ${fp}); not filed`);
  process.exit(0);
}
const tmp = path.join(os.tmpdir(), `sads-feedback-${fp}.md`);
fs.writeFileSync(tmp, body(draft, fp), { mode: 0o600 });
try {
  const create = gh(["issue", "create", "--repo", REPO,
    "--label", LABEL, "--title", title(draft), "--body-file", tmp]);
  if (create.status !== 0) {
    queue(draft, fp, "gh issue create failed");
    process.exit(3);
  }
  recordFiled(sessionId);
  console.log(`filed as ${login}: ${create.stdout.trim()} (fingerprint ${fp})`);
} finally {
  fs.rmSync(tmp, { force: true });
}
