#!/usr/bin/env node
/**
 * Deterministic 24-hour timestamp gate for SADS self-update checks
 * (zero-dependency Node port of scripts/sads-update-check.py).
 *
 * No network access. The agent runs this first; only when it prints DUE
 * does the agent run the actual update check (`npx skills check` or
 * VERSION comparison), ask the owner, and then record the check. This
 * keeps an LLM with no reliable clock from either nagging every session
 * or forgetting.
 *
 * Usage:
 *     node sads-update-check.mjs            # exit 0 + DUE, or exit 1 + NOT_DUE
 *     node sads-update-check.mjs --record   # stamp now after a completed check
 *     node sads-update-check.mjs --json
 *
 * Options:
 *     --path <file>    State file (default: $SADS_LAST_CHECK or
 *                      ~/.sads-last-check)
 *     --hours <n>      Minimum hours between checks (default: 24)
 *     --record         Record a completed check now and exit 0
 *     --now <time>     Override current time (ISO 8601 or epoch seconds);
 *                      for tests
 *     --json           Emit JSON instead of text
 *     -h, --help       Show usage
 *
 * State file: ~/.sads-last-check (override with --path or
 * $SADS_LAST_CHECK). Missing or unreadable/corrupt state is DUE. A future
 * timestamp is NOT_DUE (clock skew must not cause repeated network
 * checks). Exit 0 = DUE (or recorded), 1 = NOT_DUE, 2 = usage error or
 * unwritable state file.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const USAGE =
  "Usage: node sads-update-check.mjs [--path <file>] [--hours <n>] [--record] [--now <ISO-8601|epoch>] [--json]";

const HELP = `${USAGE}

Deterministic timestamp gate for SADS self-update checks. No network.

  (no flags)       Print DUE (exit 0) or NOT_DUE (exit 1)
  --record         Stamp the state file with now and exit 0
  --path <file>    State file (default: $SADS_LAST_CHECK or ~/.sads-last-check)
  --hours <n>      Minimum hours between checks (default: 24)
  --now <time>     Override current time (ISO 8601 or epoch seconds); for tests
  --json           Emit JSON instead of text
  -h, --help       Show this help

Missing/corrupt state is DUE; a future timestamp is NOT_DUE.`;

/** Parse an ISO 8601 string or bare epoch seconds into epoch ms, or null.
 * Naive ISO times (no offset) are treated as UTC, matching the Python
 * original. */
function parseTime(value) {
  const trimmed = String(value).trim();
  if (!trimmed) return null;
  // Accept a bare epoch too, so other tooling can stamp the same file.
  if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(trimmed)) {
    const ms = Number(trimmed) * 1000;
    return Number.isFinite(ms) ? ms : null;
  }
  let iso = trimmed.replace(" ", "T");
  if (!/(?:Z|[+-]\d{2}:?\d{2})$/i.test(iso)) iso += "Z";
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? null : ms;
}

/** Format epoch ms like Python datetime.isoformat() in UTC:
 * 2026-12-25T13:27:36+00:00 (fractional seconds only when nonzero). */
function formatIso(ms, zulu = false) {
  const iso = new Date(ms).toISOString(); // 2026-12-25T13:27:36.000Z
  const base = iso.endsWith(".000Z") ? iso.slice(0, -5) : iso.slice(0, -1);
  return zulu ? `${base}Z` : `${base}+00:00`;
}

function expandHome(p) {
  if (p === "~") return os.homedir();
  if (p.startsWith("~/")) return path.join(os.homedir(), p.slice(2));
  return p;
}

function usageError(message) {
  console.error(`FAIL: ${message}`);
  console.error(USAGE);
  process.exit(2);
}

function parseArgs(argv) {
  const args = {
    path: process.env.SADS_LAST_CHECK || "~/.sads-last-check",
    hours: 24,
    record: false,
    now: null,
    json: false,
  };
  const valueFlags = new Set(["--path", "--hours", "--now"]);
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
    if (flag === "--json" || flag === "--record") {
      if (inlineValue !== null) usageError(`${flag} takes no value`);
      if (flag === "--json") args.json = true;
      else args.record = true;
      continue;
    }
    if (!valueFlags.has(flag)) usageError(`unknown argument: ${argv[i]}`);
    const value = inlineValue !== null ? inlineValue : argv[++i];
    if (value === undefined) usageError(`${flag} requires a value`);
    if (flag === "--path") args.path = value;
    else if (flag === "--now") args.now = value;
    else if (flag === "--hours") {
      const hours = Number(value);
      if (!Number.isFinite(hours)) {
        usageError(`--hours must be a number (got: ${value})`);
      }
      args.hours = hours;
    }
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const statePath = expandHome(args.path);
  const now = args.now !== null ? parseTime(args.now) : Date.now();
  if (now === null) {
    console.error("FAIL: --now is not a valid ISO 8601 time or epoch");
    return 2;
  }

  if (args.record) {
    try {
      fs.mkdirSync(path.dirname(path.resolve(statePath)), {
        recursive: true,
      });
      fs.writeFileSync(statePath, formatIso(now, true) + "\n", "utf8");
    } catch (err) {
      console.error(
        `FAIL: could not record check to ${statePath}: ${err.message}`,
      );
      return 2;
    }
    const result = {
      recorded: true,
      path: statePath,
      checked_at: formatIso(now),
    };
    console.log(
      args.json
        ? JSON.stringify(result)
        : `RECORDED ${result.checked_at} -> ${statePath}`,
    );
    return 0;
  }

  let last = null;
  let reason = "no previous check recorded";
  if (fs.existsSync(statePath)) {
    try {
      last = parseTime(fs.readFileSync(statePath, "utf8"));
    } catch {
      last = null;
    }
    reason =
      last === null
        ? "previous timestamp unreadable/corrupt"
        : "previous check recorded";
  }

  let dueAt = null;
  let due = true;
  if (last !== null) {
    dueAt = last + args.hours * 3600 * 1000;
    due = now >= dueAt;
    reason = due
      ? `${args.hours}h elapsed`
      : `checked within the last ${args.hours}h`;
    if (last > now) {
      due = false;
      reason = "timestamp is in the future (clock skew); not due";
    }
  }

  const result = {
    due,
    path: statePath,
    last_check: last !== null ? formatIso(last) : null,
    due_at: dueAt !== null ? formatIso(dueAt) : null,
    reason,
  };
  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
  } else if (due) {
    console.log(
      `DUE: ${reason}; run the SADS update check, ask owner, then --record`,
    );
  } else {
    console.log(`NOT_DUE: ${reason}; next due ${result.due_at}`);
  }
  return due ? 0 : 1;
}

process.exit(main());
