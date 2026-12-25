#!/usr/bin/env python3
"""Deterministic SADS phase gate.

Reads a project's docs/BUILD-STATE.md and checks recorded phase evidence.
This script does not judge quality; it prevents a prompt-only claim such as
"all gates passed" from advancing work when the record itself is missing,
blocked, or contradictory.

Recognised key/value lines (case-insensitive, bullets allowed), e.g.:

    Phase: Gate
    Archetype: web-ui
    Track: Standard
    Chunk: 2 - Hero
    Checks: PASS - npm test, typecheck (output in LOG)
    Evidence: commit abc123; test output in docs/LOG.md
    Owner approval: approved
    Preview: approved - preview.html
    Rollback: redeploy previous release
    Live verified: PASS

Exit 0 = recorded gate passes. Exit 1 = blocked / invalid record.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

PHASES = ["Interview", "Roadmap", "Preview", "Chunk", "Gate", "Ship"]
ALIASES = {
    "interview": "Interview",
    "roadmap": "Roadmap",
    "preview": "Preview",
    "component preview": "Preview",
    "chunk": "Chunk",
    "chunk build": "Chunk",
    "gate": "Gate",
    "ship": "Ship",
    "deploy": "Ship",
    "launch": "Ship",
}
EMPTY = {"", "none", "n/a", "na", "pending", "tbd", "unknown", "-"}
FAIL_WORDS = re.compile(r"\b(fail|failed|blocked|blocker|not run|unverified)\b", re.I)
PASS_WORDS = re.compile(r"\b(pass|passed|approved|verified|done|complete|ok)\b", re.I)


def parse_fields(text: str) -> dict[str, str]:
    fields: dict[str, str] = {}
    for raw in text.splitlines():
        line = raw.strip().lstrip("-*").strip()
        match = re.match(r"(?:\*\*)?([A-Za-z][A-Za-z /-]{1,40}?)(?:\*\*)?\s*:\s*(.+)$", line)
        if match:
            key = re.sub(r"\s+", " ", match.group(1).strip().lower())
            # First explicit value wins; later history must not overwrite state.
            fields.setdefault(key, match.group(2).strip().strip("*").strip())
    return fields


def normalise_phase(value: str) -> str | None:
    cleaned = re.sub(r"[^a-z /-]", "", value.lower()).strip()
    cleaned = re.sub(r"\s+", " ", cleaned)
    if cleaned in ALIASES:
        return ALIASES[cleaned]
    for alias, phase in ALIASES.items():
        if cleaned.startswith(alias + " ") or cleaned.startswith(alias + " -"):
            return phase
    return None


def meaningful(value: str | None) -> bool:
    return bool(value and value.strip().lower() not in EMPTY)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", default=".", help="Project root (default: current directory)")
    parser.add_argument("--state", default="docs/BUILD-STATE.md", help="BUILD-STATE path, relative to project unless absolute")
    parser.add_argument("--expect-phase", choices=PHASES, help="Fail unless recorded phase is exactly this phase")
    parser.add_argument("--json", action="store_true", help="Emit JSON instead of text")
    args = parser.parse_args()

    project = Path(args.project).expanduser().resolve()
    state_path = Path(args.state).expanduser()
    if not state_path.is_absolute():
        state_path = project / state_path

    failures: list[str] = []
    passes: list[str] = []
    fields: dict[str, str] = {}
    phase: str | None = None

    if not state_path.is_file():
        failures.append(f"missing state file: {state_path}")
    else:
        text = state_path.read_text(encoding="utf-8", errors="replace")
        fields = parse_fields(text)
        phase = normalise_phase(fields.get("phase", ""))
        if phase is None:
            failures.append("Phase is missing or not one of: " + ", ".join(PHASES))
        else:
            passes.append(f"phase recorded: {phase}")
            if args.expect_phase and phase != args.expect_phase:
                failures.append(f"expected phase {args.expect_phase}, recorded {phase}")

        # Explicit failure anywhere in a current-state check field blocks.
        for key in ("checks", "check", "gate", "verification", "tests", "test"):
            value = fields.get(key)
            if value and FAIL_WORDS.search(value):
                failures.append(f"{key} records failure/blocker: {value}")

        if phase and PHASES.index(phase) >= PHASES.index("Roadmap"):
            if (project / "docs" / "PROJECT.md").is_file():
                passes.append("docs/PROJECT.md exists")
            else:
                failures.append("phase is Roadmap or later but docs/PROJECT.md is missing")

        archetype = fields.get("archetype", "").lower()
        if phase == "Preview" and archetype in {"web-ui", "web ui", "full-stack", "full stack"}:
            preview = fields.get("preview", "")
            if meaningful(preview) and PASS_WORDS.search(preview):
                passes.append("web-ui preview recorded approved")
            else:
                failures.append("web-ui Preview phase requires 'Preview: approved - <file>'")
        elif phase == "Preview" and archetype:
            passes.append(f"HTML preview not required for archetype: {archetype}")

        if phase in {"Gate", "Ship"}:
            checks = fields.get("checks") or fields.get("verification") or fields.get("tests")
            if meaningful(checks) and PASS_WORDS.search(checks or "") and not FAIL_WORDS.search(checks or ""):
                passes.append("checks recorded PASS")
            else:
                failures.append("Gate/Ship requires 'Checks: PASS - <commands/output location>'")

            evidence = fields.get("evidence")
            if meaningful(evidence):
                passes.append("evidence recorded")
            else:
                failures.append("Gate/Ship requires a non-empty Evidence line")

        if phase == "Gate":
            approval = fields.get("owner approval") or fields.get("approval")
            if meaningful(approval) and re.search(r"\b(approved|corrections|waived)\b", approval or "", re.I):
                passes.append("owner gate decision recorded")
            else:
                failures.append("Gate requires 'Owner approval: approved|corrections|waived + risk'")

        if phase == "Ship":
            rollback = fields.get("rollback")
            if meaningful(rollback):
                passes.append("rollback recorded")
            else:
                failures.append("Ship requires a non-empty Rollback line")
            live = fields.get("live verified") or fields.get("live verification")
            if meaningful(live) and PASS_WORDS.search(live or "") and not FAIL_WORDS.search(live or ""):
                passes.append("live verification recorded PASS")
            else:
                failures.append("Ship requires 'Live verified: PASS - <what was checked>'")

    result = {
        "ok": not failures,
        "phase": phase,
        "state": str(state_path),
        "passes": passes,
        "failures": failures,
    }
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        for item in passes:
            print(f"PASS: {item}")
        for item in failures:
            print(f"FAIL: {item}")
        print("SADS GATE: PASS" if not failures else "SADS GATE: FAIL")
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
