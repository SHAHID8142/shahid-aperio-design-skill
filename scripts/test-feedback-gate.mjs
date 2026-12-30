#!/usr/bin/env node
/**
 * Unit tests for skills/sads/scripts/sads-feedback.mjs.
 * Runs purely inside an isolated os.tmpdir() directory with zero live gh calls
 * and zero writes to ~/.sads/.
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FEEDBACK = path.join(ROOT, "skills", "sads", "scripts", "sads-feedback.mjs");

function runFeedback(args, envExtra = {}) {
  return spawnSync(process.execPath, [FEEDBACK, ...args], {
    encoding: "utf8",
    env: { ...process.env, ...envExtra },
  });
}

function writeDraft(dir, name, obj) {
  const file = path.join(dir, name);
  fs.writeFileSync(file, typeof obj === "string" ? obj : JSON.stringify(obj), "utf8");
  return file;
}

function baseDraft() {
  return {
    catalog_searched: true,
    reusable_gap: true,
    skill: "button-rules",
    type: "missing-rule",
    summary: "Clarify contrast floor for neumorphic shadow buttons",
    rule: "Interactive controls must expose visible boundary contrast and focus styling beyond soft shadows.",
    evidence_url: "https://developer.mozilla.org/en-US/docs/Web/CSS/outline",
    evidence_date: "2026-12-30",
    impact: "Low-vision users cannot identify buttons styled solely with soft canvas shadows.",
    suggested_fix: "Require border contrast and distinct hover/focus state deltas alongside shadows.",
    stack: "React + Tailwind",
    sads_version: "1.0.0",
  };
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "sads-feedback-test-"));
const queueFile = path.join(tmpDir, "feedback-queue.jsonl");
const stateFile = path.join(tmpDir, "feedback-state.json");
const env = { SADS_FEEDBACK_QUEUE: queueFile };

try {
  // 1. Clean valid payload passes validate, dry-run file, and temp queue
  const validFile = writeDraft(tmpDir, "valid.json", baseDraft());
  const valRes = runFeedback(["validate", "--file", validFile], env);
  assert.equal(valRes.status, 0, `validate should pass: ${valRes.stderr}`);
  assert.match(valRes.stdout, /valid\. fingerprint [0-9a-f]{12}/);
  const fp = valRes.stdout.match(/fingerprint ([0-9a-f]{12})/)[1];

  const dryRes = runFeedback(["file", "--file", validFile, "--dry-run"], env);
  assert.equal(dryRes.status, 0, `dry-run should pass: ${dryRes.stderr}`);
  assert.match(dryRes.stdout, /dry-run, would file to/);
  assert.match(dryRes.stdout, /label: source:agent-feedback/);
  assert.ok(dryRes.stdout.includes("catalog.md searched (true)"));
  assert.ok(dryRes.stdout.includes(`sads-feedback-fingerprint: ${fp}`));

  // Also confirm legacy `gap` type and all new semantic types are accepted, and `--label source:agent-feedback` is passed to gh
  const feedbackSrc = fs.readFileSync(FEEDBACK, "utf8");
  assert.ok(feedbackSrc.includes('"--label", LABEL') && feedbackSrc.includes('const LABEL = "source:agent-feedback"'));
  for (const t of ["gap", "conflict", "stale", "missing-skill", "missing-rule", "conflicting-rules", "stale-fact", "hook-or-script-bug"]) {
    const tf = writeDraft(tmpDir, `type-${t}.json`, { ...baseDraft(), type: t });
    const tr = runFeedback(["validate", "--file", tf], env);
    assert.equal(tr.status, 0, `type ${t} must validate: ${tr.stderr}`);
  }

  console.log("PASS: 1. Clean payload passes validate, dry-run (with source:agent-feedback label), and all supported types");

  // 2. Secret, token, PII, local-path, and disallowed URL shapes are blocked (exit 2)
  const blockedCases = [
    ["email PII", { impact: "Report from jane.doe@company.com failed contrast." }],
    ["GitHub token", { rule: "Leaky token ghp_1234567890abcdefghij123456 found." }],
    ["API key", { rule: "Key sk-abcdefghijklmnopqrstuvwx leaked in log." }],
    ["Unix home path", { impact: "Seen inside /Users/developer/private-app view." }],
    ["Relative source path", { suggested_fix: "Update src/components/SecretButton.tsx lines." }],
    ["URL in text field", { rule: "See https://internal.example.com/docs for details." }],
    ["HTTP non-HTTPS evidence_url", { evidence_url: "http://example.com/spec" }],
    ["Localhost evidence_url", { evidence_url: "https://localhost:3000/test" }],
    ["Query secret in evidence_url", { evidence_url: "https://example.com/doc?token=secretvalue" }],
    ["Mention handle", { impact: "Flagged by @internalhandle during audit." }],
  ];
  for (let i = 0; i < blockedCases.length; i++) {
    const [label, patch] = blockedCases[i];
    const f = writeDraft(tmpDir, `blocked-${i}.json`, { ...baseDraft(), ...patch });
    const res = runFeedback(["validate", "--file", f], env);
    assert.equal(res.status, 2, `blocked case "${label}" must exit 2, got ${res.status}`);
    assert.match(res.stderr, /validation failed/);
  }
  assert.equal(fs.existsSync(queueFile), false, "blocked payloads must not write to queue");

  console.log("PASS: 2. Secret/token/PII/path/unapproved-URL payloads fail closed (exit 2)");

  // 3. Invalid schema, unknown allowlist fields, and future dates are rejected (exit 2)
  const badSchemas = [
    ["unknown extra field", { ...baseDraft(), secret_note: "should fail" }],
    ["missing required rule", (() => { const d = baseDraft(); delete d.rule; return d; })()],
    ["missing catalog_searched", (() => { const d = baseDraft(); delete d.catalog_searched; return d; })()],
    ["false catalog_searched", { ...baseDraft(), catalog_searched: false }],
    ["missing reusable_gap", (() => { const d = baseDraft(); delete d.reusable_gap; return d; })()],
    ["false reusable_gap", { ...baseDraft(), reusable_gap: false }],
    ["invalid type", { ...baseDraft(), type: "feature-request" }],
    ["bad skill slug", { ...baseDraft(), skill: "Button_Rules" }],
    ["future evidence_date", { ...baseDraft(), evidence_date: "2099-01-01" }],
    ["malformed JSON", "{not-json"],
  ];
  for (let i = 0; i < badSchemas.length; i++) {
    const [label, payload] = badSchemas[i];
    const f = writeDraft(tmpDir, `schema-${i}.json`, payload);
    const res = runFeedback(["validate", "--file", f], env);
    assert.equal(res.status, 2, `schema case "${label}" must exit 2, got ${res.status}`);
  }

  console.log("PASS: 3. Unknown fields, missing required fields, bad types, and future dates rejected");

  // 4. Temp queue deduplication + session rate-limit fail closed without touching gh or ~/.sads/
  const q1 = runFeedback(["queue", "--file", validFile], env);
  assert.equal(q1.status, 0, `first queue should succeed: ${q1.stderr}`);
  assert.match(q1.stdout, /queued locally:/);

  const q2Draft = writeDraft(tmpDir, "dup.json", {
    ...baseDraft(),
    summary: "  CLARIFY contrast floor for neumorphic shadow buttons! ",
  });
  const q2 = runFeedback(["queue", "--file", q2Draft], env);
  assert.equal(q2.status, 0, `duplicate queue should exit 0: ${q2.stderr}`);
  assert.match(q2.stdout, /duplicate in local queue/);

  const lines = fs.readFileSync(queueFile, "utf8").trim().split("\n");
  assert.equal(lines.length, 1, "duplicate fingerprint must not append a second queue line");

  fs.writeFileSync(stateFile, JSON.stringify({ filed_sessions: ["ci-test-session"] }), "utf8");
  const rateLimited = runFeedback(
    ["file", "--file", validFile, "--session-id", "ci-test-session"],
    env,
  );
  assert.equal(rateLimited.status, 3, "session rate limit must exit 3 fail-closed");

  console.log("PASS: 4. Temp queue deduplicates fingerprints cleanly and session rate limit fails closed");
  console.log("\nALL 4/4 FEEDBACK-GATE TESTS PASSED");
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
